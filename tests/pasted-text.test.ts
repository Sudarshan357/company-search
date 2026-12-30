import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GET } from "../src/app/api/search/route";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { noticeFor } from "../src/lib/notice";
import { createSearch } from "../src/lib/search";
import { parseName } from "../src/lib/search/normalize";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const search = createSearch(companies);
const CIN = "U16488TG1997PTC100685"; // Manthan Logistics Private Limited, Telangana, formerly Harbourly Electricals
const numbers = (q: string) => search(q).matches.map((m) => m.company.companyNumber);
const title = (q: string) => {
  const r = search(q);
  return noticeFor({ ...r, query: q, total: r.matches.length, closestTotal: 0 })?.title;
};

describe("company numbers inside pasted text", () => {
  it.each([
    `CIN: ${CIN}`,
    `CIN ${CIN}`,
    `cin:${CIN.toLowerCase()}`,
    `CIN No. ${CIN}.`,
    `(${CIN})`,
    `Company number: ${CIN}`,
    "U16488 TG 1997 PTC 100685",
    "CIN: U16488-TG-1997-PTC-100685",
    `Manthan Logistics Private Limited ${CIN}`,
    `Manthan Logistics Pvt. Ltd. (CIN: ${CIN})`,
    `${CIN} - Manthan Logistics`,
    `${CIN}, manthn logistics, Telangana`,
    `Harbourly Electricals Pvt Ltd ${CIN}`,
  ])("%s", (q) => {
    const r = search(q);
    expect(r.matches.map((m) => m.company.companyNumber)).toEqual([CIN]);
    expect(r.matches[0]!.reason.type).toBe("exact_number");
    expect(r.numberCheck?.problem ?? null).toBeNull();
  });

  it("warns when the name belongs to another company, and shows both", () => {
    const q = `Vasundhra Chemicals Private Limited ${CIN}`;
    const r = search(q);
    expect(r.numberCheck).toMatchObject({ number: CIN, problem: "name_differs" });
    expect(r.matches[0]!.company.companyNumber).toBe(CIN);
    expect(r.matches.slice(1).map((m) => m.company.name)).toEqual(
      Array(5).fill("Vasundhra Chemicals Private Limited"),
    );
    expect(title(q)).toBe("The name and number don’t match");
  });

  it("warns even when the other name is unknown, or has a different legal form", () => {
    expect(search(`Zomato ${CIN}`).numberCheck?.problem).toBe("name_differs");
    expect(search(`Manthan Logistics Limited ${CIN}`).numberCheck?.problem).toBe("name_differs");
  });

  it("falls back to the name when no company has the number", () => {
    const r = search("Vasundhra Chemicals U99999ZZ2019PTC999999");
    expect(r.numberCheck?.problem).toBe("not_found");
    expect(r.matches).toHaveLength(5);
  });

  it("finds a mistyped number next to its right name", () => {
    expect(numbers("Vasundhra Chemicals CIN U24354DL2019PTC133219")).toEqual(["U24354DL2019PTC133291"]);
  });

  it("finds every number when several are pasted", () => {
    expect(numbers(`${CIN}, U24354DL2019PTC133291`)).toHaveLength(2);
  });

  it("works for every company as 'name CIN: number'", () => {
    for (const c of companies) {
      const r = search(`${c.name}, CIN: ${c.companyNumber}`);
      expect(r.matches.map((m) => m.company)).toEqual([c]);
      expect(r.numberCheck?.problem ?? null).toBeNull();
    }
  });
});

describe("filters without any text", () => {
  it("lists every company in the state, A to Z", () => {
    const r = search("", { state: "Karnataka" });
    expect(r.status).toBe("ok");
    expect(r.matches).toHaveLength(62);
    const names = r.matches.map((m) => m.company.name);
    expect(names).toEqual([...names].sort());
    expect(r.matches[0]!.reason.type).toBe("fits_filters");
  });

  it("combines state and status", () => {
    const expected = companies.filter((c) => c.state === "Karnataka" && c.status === "Active").length;
    expect(search("  ", { state: "Karnataka", status: "Active" }).matches).toHaveLength(expected);
  });

  it("works through the API, which still refuses an entirely empty search", async () => {
    const get = (q: string) => GET(new Request(`http://localhost/api/search${q}`));
    expect(await (await get("?state=Karnataka")).json()).toMatchObject({ status: "ok", total: 62 });
    expect((await get("?q=&state=")).status).toBe(400);
  });
});

describe("extra words", () => {
  const manthan = companies.filter((c) => /^Manthan Logistics /.test(c.name));

  it.each(["Manthan Logistics Telangana", "manthan logistics, telengana", "Manthan Logistics Pvt Ltd Telangana",
    "Manthan Logistics TG", "Manthan Logistics Telan"])("%s: the two in Telangana", (q) => {
    const r = search(q);
    expect(r.matches.map((m) => [m.company.name, m.company.state])).toEqual(
      Array(2).fill(["Manthan Logistics Private Limited", "Telangana"]),
    );
    expect(r.stateInText).toMatchObject({ state: "Telangana", found: true });
    expect(r.stateInText!.otherStates).toBeGreaterThan(0);
  });

  it("shows other states, and says so, when none is in the typed state", () => {
    const r = search("Everline Foods Kerala");
    expect(r.matches[0]!.company.state).toBe("West Bengal");
    expect(r.stateInText).toMatchObject({ state: "Kerala", found: false });
  });

  it("lets the state filter win over a typed state", () => {
    const r = search("Manthan Logistics Telangana", { state: "Karnataka" });
    expect(r.matches.map((m) => m.company.state)).toEqual(["Karnataka"]);
    expect(r.stateInText).toBeNull();
  });

  it("lists a state typed on its own", () => {
    expect(search("Karnataka").matches).toHaveLength(62);
    expect(search("tamil nadu").matches).toHaveLength(52);
  });

  it.each(["Pvt. Lmt", "prvt ltd", "Pvt Lmtd", "privte limted", "Private Ltd", "P. Ltd", "priv ltd"])(
    "%s means Private Limited",
    (ending) => {
      const { matches } = search(`Vasundhra Chemicals ${ending}`);
      expect(matches.map((m) => m.reason.type)).toEqual(Array(5).fill("exact_name"));
    },
  );

  it.each(["The Manthan Logistics", "Manthan Logistics Co", "Messrs Manthan Logistics", "M/s. Manthan Logistics",
    "Manthan Logistics & Company"])("%s", (q) => expect(search(q).matches).toHaveLength(manthan.length));

  it("says which words it ignored", () => {
    expect(search("The Manthan Logistics").ignoredWords).toEqual(["The"]);
    expect(search("Manthan Logistics").ignoredWords).toEqual([]);
  });

  it("ignores India after the legal ending, but not inside the name", () => {
    expect(search("Udayan Healthcare Limited India").matches[0]!.company.name).toBe("Udayan Healthcare Limited");
    expect(search("Yashodeep Healthcare India").matches).toHaveLength(3);
  });

  it("still suggests closest names after ignoring words", () => {
    expect(search("The Kaveriya Traders").closest).toHaveLength(6);
  });

  it.each(["The Zomato", "Zomato Telangana", "Delhi Foods", "Zomato Pvt Lmt", "Tata Steels Karnataka"])(
    "%s still finds nothing",
    (q) => expect(search(q)).toMatchObject({ status: "no_match", matches: [], closest: [] }),
  );

  it("never changes a word that belongs to a real name", () => {
    for (const c of companies) {
      const plain = c.name.toLowerCase().replace(/[()]/g, "");
      expect(parseName(c.name).words.join(" ")).toBe(plain);
    }
  });
});
