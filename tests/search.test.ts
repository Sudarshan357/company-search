import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { createSearch } from "../src/lib/search";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const search = createSearch(companies);
const names = (q: string) => search(q).matches.map((m) => m.company.name);
const types = (q: string) => search(q).matches.map((m) => m.reason.type);

describe("agreed cases", () => {
  it("Udayan Healthcare Limited: current, then other legal form, then old name", () => {
    const { matches } = search("Udayan Healthcare Limited");
    expect(matches.map((m) => [m.company.name, m.company.state, m.reason.type])).toEqual([
      ["Udayan Healthcare Limited", "Delhi", "exact_name"],
      ["Udayan Healthcare Limited", "Uttar Pradesh", "exact_name"],
      ["Udayan Healthcare Private Limited", "Kerala", "different_legal_form"],
      ["Udayan Healthcare Private Limited", "Telangana", "different_legal_form"],
      ["Vasundhra Packaging Limited", "Maharashtra", "exact_old_name"],
    ]);
    expect(matches[4]!.reason.message).toBe("Formerly Udayan Healthcare Limited");
  });

  it("Yashodeep Agro Private Limited + Delhi: both companies", () => {
    const { matches } = search("Yashodeep Agro Private Limited", { state: "Delhi" });
    expect(matches.map((m) => m.company.incorporated.slice(0, 4))).toEqual(["1985", "2015"]);
    expect(matches.every((m) => m.reason.type === "exact_name")).toBe(true);
  });

  it("Everline Foods: found by old name", () => {
    const { matches } = search("Everline Foods");
    expect(matches).toHaveLength(1);
    expect(matches[0]!.company.name).toBe("Quillon Agro India Private Limited");
    expect(matches[0]!.reason).toMatchObject({
      type: "exact_old_name",
      message: "Formerly Everline Foods Pvt Ltd",
    });
  });

  it("kaveria trading: all Kaveriya Trading companies and nothing else", () => {
    const { matches } = search("kaveria trading");
    expect(matches).toHaveLength(6);
    for (const m of matches) {
      expect(m.company.name).toMatch(/^Kaveriya Trading /);
      expect(m.reason.type).toBe("misspelling");
    }
  });

  it("a company number returns only that company", () => {
    const { matches } = search("U24354DL2019PTC133291");
    expect(matches).toHaveLength(1);
    expect(matches[0]!.company).toMatchObject({
      name: "Vasundhra Chemicals Private Limited",
      state: "Delhi",
    });
    expect(matches[0]!.reason.type).toBe("exact_number");
  });

  it("Zomato: no match", () => {
    expect(search("Zomato")).toMatchObject({
      status: "no_match",
      matches: [],
      unknownWords: ["zomato"],
    });
  });

  it("every full exact name returns a company with that name first, and all its twins", () => {
    for (const c of companies) {
      const { matches } = search(c.name);
      expect(matches[0]!.company.name).toBe(c.name);
      const twins = companies.filter((o) => o.name === c.name).length;
      expect(matches.slice(0, twins).every((m) => m.company.name === c.name)).toBe(true);
    }
  });

  it("empty, symbols-only and 500-character input do not crash", () => {
    expect(search("").status).toBe("empty");
    expect(search("   ").status).toBe("empty");
    expect(search("@#$%^&*()!!").status).toBe("no_searchable_text");
    expect(search("a".repeat(500)).status).toBe("too_long");
    expect(search("ab ".repeat(166) + "ab").status).toBe("too_long");
  });
});

describe("whole-dataset guarantees", () => {
  it("every company is found by its number, in any case or spacing", () => {
    for (const c of companies) {
      const typed = ` ${c.companyNumber.toLowerCase().replace(/^(.{6})/, "$1 ")} `;
      expect(search(typed).matches.map((m) => m.company)).toEqual([c]);
    }
  });

  it("every old name finds its company, labelled, and below all current-name matches", () => {
    for (const c of companies.filter((c) => c.oldName)) {
      const { matches } = search(c.oldName!);
      const at = matches.findIndex((m) => m.company === c);
      expect(matches[at]!.reason).toMatchObject({
        type: "exact_old_name",
        message: `Formerly ${c.oldName}`,
      });
      const after = matches.slice(at).map((m) => m.reason.type);
      expect(after).not.toContain("exact_name");
      expect(after).not.toContain("different_legal_form");
    }
  });
});

describe("names as people type them", () => {
  it.each(["Pvt Ltd", "pvt. ltd.", "PRIVATE LIMITED", "(P) Ltd", "Pvt.Ltd."])(
    "treats %s as Private Limited",
    (form) => {
      expect(types(`vasundhra chemicals ${form}`)).toEqual(Array(5).fill("exact_name"));
    },
  );

  it.each([
    ["kavria trading", "Kaveriya Trading"],
    ["vasundara chemicals", "Vasundhra Chemicals"],
    ["vasundhara chemicals pvt ltd", "Vasundhra Chemicals"],
    ["blue peak infra", "Bluepeak Infra"],
    ["kaveriyatrading", "Kaveriya Trading"],
    ["yashodip helthcare", "Yashodeep Healthcare"],
  ])("%s finds %s", (typed, expected) => {
    const found = names(typed);
    expect(found.length).toBeGreaterThan(0);
    expect(found.every((n) => n.startsWith(expected))).toBe(true);
  });

  it("keeps matching while the legal ending is half typed", () => {
    expect(names("Udayan Healthcare Priv")).toHaveLength(2);
    expect(names("Udayan Healthcare Lim").length).toBeGreaterThanOrEqual(4);
  });

  it("finds a misspelt old name and still says Formerly", () => {
    const { matches } = search("evrline foods");
    expect(matches).toHaveLength(1);
    expect(matches[0]!.reason.type).toBe("misspelling");
    expect(matches[0]!.reason.message).toContain("Formerly Everline Foods Pvt Ltd");
  });

  it("only suggests the company when its number is mistyped", () => {
    const { status, matches, closest } = search("U24354DL2019PTC133219");
    expect({ status, matches }).toEqual({ status: "no_match", matches: [] });
    expect(closest.map((c) => c.company.companyNumber)).toEqual(["U24354DL2019PTC133291"]);
  });
});

describe("no weak guesses", () => {
  it.each([
    "Infosys", "Tata Steels", "Reliance", "Flipkart", "Wipro", "Paytm", "Swiggy",
    "Kaveriya Airlines", "Mahindra Logistics", "Sunrise Foods Private Limited",
    "U99999ZZ2019PTC999999", "constructor", "__proto__",
  ])("%s: no match", (q) => {
    expect(search(q)).toMatchObject({ status: "no_match", matches: [] });
  });

  it.each([
    ["chandik ago", /^Chandika Agro /],
    ["nilgiric ago", /^Nilgirica Agro /],
  ])("%s: a typo in both words never drops a word", (q, expected) => {
    const { matches } = search(q);
    expect(matches.length).toBeGreaterThan(0);
    for (const { company, reason } of matches) {
      expect(reason.field === "oldName" ? company.oldName : company.name).toMatch(expected);
    }
  });

  it("says a bare legal ending is too general", () => {
    expect(search("Private Limited").status).toBe("too_general");
  });
});

describe("filters", () => {
  it("says when filters, not the name, removed every match", () => {
    expect(search("Everline Foods", { state: "Kerala" })).toMatchObject({
      status: "filtered_out",
      matches: [],
      hiddenByFilters: 1,
    });
  });

  it("combines state and status and counts what is hidden", () => {
    const r = search("Kaveriya Trading Private Limited", { state: "Karnataka", status: "Active" });
    expect(r.matches.map((m) => m.company.companyNumber)).toEqual(["U80190KA2024PTC165760"]);
    expect(r.hiddenByFilters).toBe(5);
  });
});
