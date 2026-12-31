import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { noticeFor, readingNote } from "../src/lib/notice";
import { createSearch, type Filters } from "../src/lib/search";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const respond = (query: string, filters?: Filters) => {
  const r = search(query, filters);
  return { ...r, query, total: r.matches.length, closestTotal: r.closest.length };
};
/** "Name, state year" for the first few results. */
const top = (query: string, count: number) =>
  search(query)
    .matches.slice(0, count)
    .map(({ company: c }) => `${c.name}, ${c.state} ${c.incorporated.slice(0, 4)}`);

describe('"in" right before a state', () => {
  it("shows the plain name before the India one", () => {
    expect(top("Chandika Textiles in Uttar Pradesh", 2)).toEqual([
      "Chandika Textiles Private Limited, Uttar Pradesh 2023",
      "Chandika Textiles India Private Limited, Uttar Pradesh 2022",
    ]);
  });

  it("finds Foods in Delhi", () => {
    expect(top("Foods in Delhi", 1)).toEqual(["Aarohan Foods Private Limited, Delhi 2003"]);
  });

  it("is not a spelling correction", () => {
    const r = respond("Aarohan Steels in Delhi");
    expect(r.matches[0]!.reason.type).toBe("name_without_legal_form");
    expect(r.matches[0]!.company.state).toBe("Delhi");
    expect(noticeFor(r)?.title).not.toContain("Showing results for");
  });

  it.each([
    ["Foods in Tamil Nadu", "Foods Tamil Nadu"],
    ["Foods in TN", "Foods TN"],
    ["Foods in Karnataka", "Foods Karnataka"],
    ["in Delhi", "Delhi"],
  ])("%s gives the same answer as %s", (withIn, without) => {
    const plain = search(without);
    expect(search(withIn).matches).toEqual(plain.matches);
    expect(search(withIn).stateInText).toEqual(plain.stateInText);
  });

  it("still means the start of India anywhere else", () => {
    const { matches } = search("Chandika Textiles in");
    expect(matches.map((m) => m.company.name)).toEqual(Array(2).fill("Chandika Textiles India Private Limited"));
    expect(search("in Zomato Delhi").matches).toEqual([]);
  });
});

describe('"companies" is an extra word, like "company"', () => {
  it("textile companies in Kerala: the 5 Textiles companies there come first", () => {
    const r = search("textile companies in Kerala");
    expect(r.matches.slice(0, 5).map((m) => [m.company.state, m.reason.field])).toEqual(
      Array(5).fill(["Kerala", "name"]),
    );
    expect(r.matches.slice(0, 5).every((m) => m.company.name.includes("Textiles"))).toBe(true);
    expect(r.stateInText).toEqual({ state: "Kerala", inState: 6, filterState: null });
    expect(r.ignoredWords).toEqual(["companies"]);
  });

  it("companies in Delhi lists the 70 there", () => {
    expect(search("companies in Delhi").matches).toHaveLength(70);
  });

  it.each(["companies", "Zomato companies"])("%s finds nothing", (q) => {
    expect(search(q).matches).toEqual([]);
  });
});

describe("a year at the end", () => {
  it("Yashodeep Agro 1985: that year first, the rest below in their usual order", () => {
    const r = respond("Yashodeep Agro 1985");
    expect(top("Yashodeep Agro 1985", 1)).toEqual(["Yashodeep Agro Private Limited, Delhi 1985"]);
    const usual = search("Yashodeep Agro").matches;
    expect(r.matches.slice(1)).toEqual(usual.filter((m) => m.company !== r.matches[0]!.company));
    expect(r.yearInText).toEqual({ year: "1985", inYear: 1 });
    expect(readingNote(r)).toBe(
      "You typed 1985, so companies registered that year come first. Other years are listed below them.",
    );
  });

  it("puts the year above a closer name match", () => {
    expect(top("Yashodeep Agro 2005", 1)).toEqual(["Yashodeep Agro India Limited, Gujarat 2005"]);
  });

  it("Yashodeep Agro 1990: shows them all and says none is from that year", () => {
    const r = respond("Yashodeep Agro 1990");
    expect(r.matches).toEqual(search("Yashodeep Agro").matches);
    expect(readingNote(r)).toBe("You typed 1990, but none of these was registered that year, so all are shown.");
  });

  it("says so when every result is from that year", () => {
    expect(readingNote(respond("Devgiri Chemicals 2006", { state: "Maharashtra" }))).toBe(
      "You typed 2006, and all of these were registered that year.",
    );
  });

  it.each(["Yashodeep Agro Delhi 2015", "Yashodeep Agro 2015 Delhi", "Yashodeep Agro in Delhi 2015 active"])(
    "works together with a state: %s",
    (q) => {
      const r = respond(q);
      expect(r.matches.slice(0, 2).map((m) => m.company.companyNumber)).toEqual([
        "U49764DL2015PTC170829",
        "U20269DL1985PTC126715",
      ]);
      expect(readingNote(r)).toContain("Companies registered in 2015 come first in each group.");
    },
  );

  it("keeps the typed state first when no company there is from that year", () => {
    const states = search("Yashodeep Agro Delhi 1997").matches.map((m) => m.company.state);
    expect(states.slice(0, 3)).toEqual(["Delhi", "Delhi", "Rajasthan"]);
  });

  it("counts only what the filters leave", () => {
    const r = respond("Yashodeep Agro 1985", { state: "Tamil Nadu" });
    expect(r.yearInText).toEqual({ year: "1985", inYear: 0 });
  });

  it("is only left out when it is not at the end", () => {
    const r = respond("1985 Yashodeep Agro");
    expect(r.yearInText).toBeNull();
    expect(r.matches).toEqual(search("Yashodeep Agro").matches);
    expect(readingNote(r)).toBe("Left out “1985”.");
  });

  it.each([
    "U20269DL1985PTC126715",
    "U20269 DL 1985 PTC 126715",
    "U20269DL1985",
    "U20269 DL 1985",
    "20269 DL 1985",
    "Yashodeep Agro U20269 DL 1985",
    "Yashodeep Agro PTC 1985",
    "Yashodeep Agro U20269DL1985PTC126715",
    "126715",
    "1985",
  ])("part of a company number is not a year: %s", (q) => {
    expect(search(q).yearInText).toBeNull();
  });
});

describe('"in" right before a year at the end', () => {
  it.each([
    ["Yashodeep Agro in 1985", "Yashodeep Agro 1985"],
    ["Yashodeep Agro in 1985 active", "Yashodeep Agro 1985 active"],
    ["Yashodeep Agro in Delhi in 2015", "Yashodeep Agro Delhi 2015"],
    ["yashodep agro in 1985", "yashodep agro 1985"],
  ])("%s gives the same answer as %s", (withIn, without) => {
    const plain = search(without);
    expect(search(withIn).matches).toEqual(plain.matches);
    expect(search(withIn).yearInText).toEqual(plain.yearInText);
  });

  it("Yashodeep Agro in 1985: the Delhi company first", () => {
    expect(top("Yashodeep Agro in 1985", 1)).toEqual(["Yashodeep Agro Private Limited, Delhi 1985"]);
    expect(search("Yashodeep Agro in 1985").matches).toHaveLength(7);
  });

  it("still means the start of India when the number is not a year", () => {
    expect(search("Yashodeep Agro in PTC 1985").yearInText).toBeNull();
    expect(search("Yashodeep Agro in").matches.every((m) => m.company.name.includes("India"))).toBe(true);
  });
});

describe("saying that none was registered that year", () => {
  const NONE = "none of these was registered that year";

  it("is true of every company with the name", () => {
    for (let year = 1980; year <= 2026; year++) {
      const r = respond(`Yashodeep Agro in ${year}`);
      const isFound = search("Yashodeep Agro").matches.some((m) => m.company.incorporated.startsWith(String(year)));
      expect(readingNote(r)!.includes(NONE), String(year)).toBe(!isFound);
    }
  });

  it("is not said when a filter hides the company from that year", () => {
    expect(readingNote(respond("Yashodeep Agro 1985", { state: "Tamil Nadu" }))).toBe(
      "You typed 1985. Your filters are hiding the only company registered that year.",
    );
    expect(readingNote(respond("Yashodeep Agro 1990", { state: "Tamil Nadu" }))).toContain(NONE);
  });
});
