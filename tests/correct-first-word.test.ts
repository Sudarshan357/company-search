import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { noticeFor } from "../src/lib/notice";
import { createSearch } from "../src/lib/search";
import { correctBySound, correctFirstWord } from "../src/lib/search/correct-first-word";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const ids = (q: string) => search(q).matches.map((m) => m.company.companyNumber);
const notice = (query: string) => {
  const r = search(query);
  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });
};

describe("a badly misspelt first word", () => {
  it.each([
    ["vasunmdr", "vasundhra", 37, "Vasundhra"],
    ["chsdik", "chandika", 20, "Chandika"],
    ["yashdep", "yashodeep", 32, "Yashodeep"],
    ["vasunmdr chemicals", "vasundhra chemicals", 5, "Vasundhra Chemicals"],
    ["the vasunmdr chemicals", "vasundhra chemicals", 5, "Vasundhra Chemicals"],
    ["vasunmdr chemcials", "vasundhra chemicals", 5, "Vasundhra Chemicals"],
  ])("%s finds what %s finds, as a correction", (typed, right, count, words) => {
    expect(ids(typed)).toHaveLength(count);
    expect(ids(typed)).toEqual(ids(right));
    for (const m of search(typed).matches) expect(m.reason.type).toBe("misspelling");
    expect(notice(typed)?.title).toBe(`Showing results for “${words}”`);
    expect(notice(typed)?.detail).toContain(`No company matches “${typed}” as typed.`);
  });

  it("vasunmdr: 31 companies have the name today, and 6 had it before", () => {
    const { matches } = search("vasunmdr");
    expect(matches.filter((m) => m.reason.field === "name")).toHaveLength(31);
    expect(matches.filter((m) => m.reason.field === "oldName")).toHaveLength(6);
  });

  it.each(["titan", "indus", "parle", "zomato", "flipkart", "zomato foods", "chsd", "vasunmdr zomato"])(
    "%s finds nothing",
    (q) => expect(search(q)).toMatchObject({ status: "no_match", matches: [], correctedTo: null }),
  );

  it("keeps the closest names when the corrected text finds nothing", () => {
    const r = search("Kaveria Traders");
    expect(r.status).toBe("no_match");
    expect(r.closest).toHaveLength(6);
  });
});

describe("which word is meant", () => {
  const words = new Set(["chandika", "kaveriya", "kaverita"]);
  it.each([
    ["chsdik", "chandika"], // two mistakes in six letters
    ["chsnd", "chandika"], // one mistake in five
    ["chsdi", null], // two mistakes in five
    ["chnd", null], // too short
    ["shandika", null], // another first letter
    ["kavreri", null], // fits two words equally well
  ])("%s: %s", (typed, word) => expect(correctFirstWord(typed, words)).toBe(word));
});

describe("a first word spelled the way it sounds", () => {
  it.each([
    ["yasodip agro", "yashodeep agro", 7, "Yashodeep Agro"],
    ["washundhara", "vasundhra", 37, "Vasundhra"],
    ["zefirus steels", "zephyrus steels", 2, "Zephyrus Steels"],
    ["oodayan", "udayan", 34, "Udayan"],
  ])("%s finds what %s finds, as a correction", (typed, right, count, words) => {
    expect(ids(typed)).toHaveLength(count);
    expect(ids(typed)).toEqual(ids(right));
    for (const m of search(typed).matches) expect(m.reason.type).toBe("misspelling");
    expect(notice(typed)?.title).toBe(`Showing results for “${words}”`);
  });

  it.each(["zomato", "flipkart", "lakshmi", "lakshmi foods", "yasodip zomato"])("%s finds nothing", (q) =>
    expect(search(q)).toMatchObject({ status: "no_match", matches: [] }),
  );

  const words = new Set(["yashodeep", "udayan", "manthara", "mantharo"]);
  it.each([
    ["yasodip", "yashodeep"],
    ["yasodap", "yashodeep"], // one mistake besides the sounds
    ["yasadap", null], // two
    ["udian", null], // too short
    ["mantari", null], // fits two words equally well
    ["mantaro", "mantharo"], // one of the two is clearly closer
  ])("%s: %s", (typed, word) => expect(correctBySound(typed, words)).toBe(word));
});
