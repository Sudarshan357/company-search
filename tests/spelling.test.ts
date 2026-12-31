import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { noticeFor } from "../src/lib/notice";
import { createSearch, type Filters } from "../src/lib/search";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const notice = (query: string, filters?: Filters) => {
  const r = search(query, filters);
  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });
};
const GENERIC = "No exact match, showing close spellings";
const bold = (q: string) => notice(q)?.corrected?.filter((w) => w.corrected).map((w) => w.text);
const nameFound = (q: string) =>
  search(q).matches.map((m) => (m.reason.field === "oldName" ? m.company.oldName : m.company.name));

describe("6. spelling corrected to one name", () => {
  it("Udaan: says when it is an old name for only some of the results", () => {
    expect(notice("Udaan")).toMatchObject({
      title: "Showing results for “Udayan”",
      detail: "No company matches “Udaan” as typed. Some of these companies used this name before.",
    });
    expect(bold("Udaan")).toEqual(["Udayan"]);
  });

  it("does not call a stretched state name a company name", () => {
    expect(search("gujaaaarat").matches).toEqual([]);
  });

  it.each([
    ["mantan logistix", "Manthan Logistics", ["Manthan", "Logistics"]],
    ["manthan logistix", "Manthan Logistics", ["Logistics"]],
    ["logistix mantan", "Manthan Logistics", ["Manthan", "Logistics"]],
    ["kaveria trading", "Kaveriya Trading", ["Kaveriya"]],
    ["chandra textiles", "Chandika Textiles", ["Chandika"]],
    ["Kaveriya Infrastructure", "Kaveriya Infra", ["Infra"]],
    ["blue peak infra", "Bluepeak Infra", ["Bluepeak"]],
    ["kaveriyatrading", "Kaveriya Trading", ["Kaveriya", "Trading"]],
  ])("%s", (q, words, corrected) => {
    expect(notice(q)).toMatchObject({
      title: `Showing results for “${words}”`,
      detail: `No company matches “${q}” as typed.`,
    });
    expect(bold(q)).toEqual(corrected);
  });

  it("adds India only when it was typed", () => {
    expect(notice("mantan logistix india")?.title).toBe("Showing results for “Manthan Logistics India”");
    expect(bold("mantan logistix india")).toEqual(["Manthan", "Logistics"]);
  });

  it("adds a typed legal ending only when every result has it", () => {
    expect(notice("vasundara chemicals pvt ltd")?.title).toBe(
      "Showing results for “Vasundhra Chemicals Private Limited”",
    );
    // One of these is Manthan Logistics Limited.
    expect(notice("mantan logistix pvt ltd")?.title).toBe("Showing results for “Manthan Logistics”");
  });

  it("shows an old name, and says it is one", () => {
    expect(notice("evrline foods")).toMatchObject({
      title: "Showing results for “Everline Foods”",
      detail: "No company matches “evrline foods” as typed. “Everline Foods” is an old name.",
    });
  });

  it("says when it is an old name for only some of them", () => {
    const fields = new Set(search("arohan foods").matches.map((m) => m.reason.field));
    expect(fields).toEqual(new Set(["name", "oldName"]));
    expect(notice("arohan foods")).toMatchObject({
      title: "Showing results for “Aarohan Foods”",
      detail: "No company matches “arohan foods” as typed. Some of these companies used this name before.",
    });
  });

  it("stays the same when a filter hides some results", () => {
    expect(notice("kaveria trading", { state: "Karnataka" })?.title).toBe("Showing results for “Kaveriya Trading”");
  });

  it("does not appear when the text matched as typed", () => {
    for (const q of ["Manthan Logistics", "manthan l", "Falcon Logistics", "Everline Foods", "Udayan Healthcare Limited"]) {
      expect(search(q).correctedTo).toBeNull();
    }
  });
});

describe("a corrected name shows what the right spelling shows, in the same order", () => {
  const ids = (q: string) => search(q).matches.map((m) => m.company.companyNumber);
  it.each([
    ["yashodeep agto", "Yashodeep Agro", 7],
    ["yashodeep agto pvt ltd", "Yashodeep Agro Pvt Ltd", 7],
    ["vasundhra agor", "Vasundhra Agro", 4],
    ["queelon steels", "Quillon Steels", 6],
    ["Vasundhara Agro", "Vasundhra Agro", 4],
    ["yashodeep agto delhi", "Yashodeep Agro Delhi", 7],
  ])("%s", (typed, right, count) => {
    expect(ids(typed)).toHaveLength(count);
    expect(ids(typed)).toEqual(ids(right));
    for (const m of search(typed).matches) expect(m.reason.type).toBe("misspelling");
    expect(notice(typed)?.title).toBe("Showing results for “" + right.split(" ").slice(0, 2).join(" ") + "”");
  });
});

describe("7. spelling corrected to different names", () => {
  it.each(["kaveria t", "mantan"])("%s", (q) => {
    const words = new Set(nameFound(q).map((n) => n!.split(" ").slice(0, 2).join(" ")));
    expect(words.size).toBeGreaterThan(1);
    if (q === "kaveria t") expect(notice(q)?.title).toBe(GENERIC);
    // Every result of "mantan" corrects to the one word that was typed.
    else expect(notice(q)?.title).toBe("Showing results for “Manthan”");
  });
});

describe("8. repeated letters", () => {
  it.each([
    ["maaaanthan logistics", /^Manthan Logistics /, "Manthan Logistics", ["Manthan"]],
    ["quilllllon", /^Quillon /, "Quillon", ["Quillon"]],
    ["Manthan Logisticsssss", /^Manthan Logistics /, "Manthan Logistics", ["Logistics"]],
    ["quilllllon traaaaading", /^Quillon Trading /, "Quillon Trading", ["Quillon", "Trading"]],
    ["maaaanthan logistix", /^Manthan Logistics /, "Manthan Logistics", ["Manthan", "Logistics"]],
  ])("%s", (q, name, title, corrected) => {
    const { matches } = search(q);
    expect(matches.length).toBeGreaterThan(0);
    for (const found of nameFound(q)) expect(found).toMatch(name);
    for (const m of matches) expect(m.reason.type).toBe("misspelling");
    expect(notice(q)?.title).toBe(`Showing results for “${title}”`);
    expect(bold(q)).toEqual(corrected);
  });

  it("finds the same companies, in the same order, as the right spelling", () => {
    const ids = (q: string) => search(q).matches.map((m) => m.company.companyNumber);
    expect(ids("maaaanthan logistics")).toEqual(ids("Manthan Logistics"));
  });

  it.each(["Zomato", "Zomatoooo", "asdfgh", "aaaaaa", "aaaaaaaaaa", "aaaaaa foods", "innnnn", "teeee"])(
    "%s: no companies",
    (q) => expect(search(q).matches).toEqual([]),
  );
});

describe("9. company number typos keep their messages", () => {
  it("does not call them spelling corrections", () => {
    const q = "Vasundhra Chemicals U24354DL2019PTC133219";
    expect(notice(q)?.title).toBe("No company has this number, showing the closest one");
    expect(search(q).correctedTo).toBeNull();
  });
});
