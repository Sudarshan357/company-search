import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { noticeFor } from "../src/lib/notice";
import { createSearch, type Filters } from "../src/lib/search";
import { parseName } from "../src/lib/search/normalize";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const search = createSearch(companies);
const ids = (q: string) => search(q).matches.map((m) => m.company.companyNumber);
const names = (q: string) =>
  search(q).matches.map((m) => (m.reason.field === "oldName" ? m.company.oldName : m.company.name));
const notice = (query: string, filters?: Filters) => {
  const r = search(query, filters);
  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: r.closest.length });
};

describe("joined words that found nothing before", () => {
  it.each([
    ["vasundraelect", "vasundra elect", 3, "Vasundhra Electricals"],
    ["VasundraElect", "vasundra elect", 3, "Vasundhra Electricals"],
    ["kaveriyatradingpvtltd", "kaveriya trading pvt ltd", 6, "Kaveriya Trading Private Limited"],
    [
      "kaveriatradingprivatelimited",
      "kaveria trading private limited",
      6,
      "Kaveriya Trading Private Limited",
    ],
    [
      "aarohaninfraindiaprivatelimited",
      "aarohan infra india private limited",
      2,
      "Aarohan Infra India Private Limited",
    ],
    ["manthanlogis", "manthan logis", 7, "Manthan Logistics"],
    ["everlinefoodspvtltd", "everline foods pvt ltd", 1, "Everline Foods Private Limited"],
  ])("%s finds what “%s” finds", (joined, spaced, count, title) => {
    expect(ids(joined)).toEqual(ids(spaced));
    expect(ids(joined)).toHaveLength(count);
    expect(notice(joined)?.title).toBe(`Showing results for “${title}”`);
    expect(notice(joined)?.detail).toContain(`No company matches “${joined}” as typed.`);
  });

  it("is never called an exact match", () => {
    for (const q of ["vasundraelect", "kaveriyatradingpvtltd", "everlinefoodspvtltd"]) {
      const r = search(q);
      expect(r.matches.length).toBeGreaterThan(0);
      for (const m of r.matches) expect(m.reason.type).toBe("misspelling");
      expect(r.exactNameCount + r.nameWithoutFormCount + r.formerNameCount).toBe(0);
    }
  });

  it("shows the words that were split in bold", () => {
    expect(notice("vasundraelect")?.corrected).toEqual([
      { text: "Vasundhra", corrected: true },
      { text: "Electricals", corrected: true },
    ]);
  });

  it("says when it is an old name", () => {
    expect(names("everlinefoodspvtltd")).toEqual(["Everline Foods Pvt Ltd"]);
    expect(notice("everlinefoodspvtltd")?.detail).toContain("is an old name.");
  });

  it("still reads a state typed after it", () => {
    const r = search("vasundraelect kerala");
    expect(r.stateInText?.state).toBe("Kerala");
    expect(r.matches).toHaveLength(3);
  });

  it("still says when filters hide the results", () => {
    const states = new Set(search("vasundraelect").matches.map((m) => m.company.state));
    const elsewhere = (["Delhi", "Gujarat", "Kerala", "Karnataka"] as const).find((s) => !states.has(s))!;
    expect(search("vasundraelect", { state: elsewhere })).toMatchObject({
      status: "filtered_out",
      hiddenByFilters: 3,
    });
  });
});

describe("a missing space changes nothing but the message", () => {
  it.each([
    ["vasundhraelectricals", "vasundhra electricals", 3],
    ["manthanlogistics", "manthan logistics", 7],
    ["manthanlogistic", "manthan logistic", 7],
    ["mantanlogistics", "mantan logistics", 7],
    ["everlinefoods", "everline foods", 1],
    ["yashodeepagro delhi", "yashodeep agro delhi", null],
    ["yashodeepagro1985", "yashodeep agro 1985", null],
    ["manthan logisticspvtltd", "manthan logistics pvt ltd", null],
    ["manthanlogistics pvtltd", "manthan logistics pvt ltd", null],
    ["manthan logistics privatelimited", "manthan logistics private limited", null],
    ["vasundhra electricalsindia", "vasundhra electricals india", null],
  ])("%s = %s", (joined, spaced, count) => {
    expect(ids(joined)).toEqual(ids(spaced));
    expect(ids(joined).length).toBeGreaterThan(0);
    if (count) expect(ids(joined)).toHaveLength(count);
    for (const m of search(joined).matches) expect(m.reason.type).toBe("misspelling");
    expect(notice(joined)?.title).toMatch(/^Showing results for/);
  });

  it("holds for names all through the list, today's and old", () => {
    const all = companies.flatMap((c) => (c.oldName ? [c.name, c.oldName] : [c.name]));
    const bases = [...new Set(all.map((n) => parseName(n).base))].filter((b) => b.includes(" "));
    expect(bases.length).toBeGreaterThan(300);
    // Every fifth one, to keep the tests quick.
    const different = bases
      .filter((_, i) => i % 5 === 0)
      .filter((b) => ids(b.replaceAll(" ", "")).join() !== ids(b).join());
    expect(different).toEqual([]);
  });
});

describe("a missing space beside a state or a year", () => {
  it.each([
    ["fods indelhi", "foods in delhi"],
    ["textiles inkerala", "textiles in kerala"],
    ["steelsgujarat", "steels gujarat"],
    ["yashodeep agro1985", "yashodeep agro 1985"],
    ["yashodeepagro delhi2015", "yashodeep agro delhi 2015"],
    ["yashodeep agro indelhi2015", "yashodeep agro in delhi 2015"],
    ["man than logistics", "manthan logistics"],
    ["foods in dehli", "foods in delhi"],
    ["textiles karnatka", "textiles karnataka"],
    ["steels gujrat", "steels gujarat"],
  ])("%s = %s", (typed, right) => {
    expect(ids(typed)).toEqual(ids(right));
    expect(ids(typed).length).toBeGreaterThan(0);
    expect(search(typed).stateInText).toEqual(search(right).stateInText);
    expect(search(typed).yearInText).toEqual(search(right).yearInText);
  });

  it.each(["zomato indelhi", "zomato1985", "zomato delhi2015", "yashodeep agro198", "yashodeep agro19855"])(
    "%s: no companies",
    (q) => expect(search(q).matches).toEqual([]),
  );
});

describe("a state joined to the name", () => {
  it.each([
    ["manthanlogisticstelangana", "manthan logistics telangana", "Telangana"],
    ["yashodeepagrotamilnadu", "yashodeep agro tamil nadu", "Tamil Nadu"],
    ["delhifoods", "delhi foods", "Delhi"],
    ["foodsindelhi", "foods in delhi", "Delhi"],
  ])("%s = %s", (joined, spaced, state) => {
    expect(ids(joined)).toEqual(ids(spaced));
    expect(ids(joined).length).toBeGreaterThan(0);
    expect(search(joined).stateInText?.state).toBe(state);
  });

  it.each(["manthanlogisticstg", "manthanlogisticsup", "dlfoods", "foodsindl"])(
    "%s: a two-letter code is not read as a state",
    (q) => expect(search(q).stateInText).toBeNull(),
  );

  it.each(["zomatodelhi", "delhikerala", "zomatoindelhi"])("%s: no name, no companies", (q) =>
    expect(search(q).matches).toEqual([]),
  );
});

describe("a part that is not in the list finds nothing", () => {
  it.each([
    "zomatotrading",
    "zomatofoods",
    "zomatofoodspvtltd",
    "swiggylogistics",
    "tradingzomato",
    "vasundhrazomato",
    "vasundhraairlines",
    // Only the last word can be unfinished.
    "vasuelectricals",
    // Not "infras tar", for Tarangini Infra: three letters fit by chance.
    "infrastar",
    // Not "jaldha" in Rajasthan.
    "jaldharamanthan",
    "zomatotr",
    "privatelimited",
    "asdfghjklqwerty",
    "a".repeat(140),
  ])("%s", (q) => expect(search(q).matches).toEqual([]));
});
