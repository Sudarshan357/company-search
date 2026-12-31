import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { leftOutNote, noticeFor } from "../src/lib/notice";
import { createSearch, type Filters } from "../src/lib/search";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const search = createSearch(companies);
const CIN = "U16488TG1997PTC100685"; // Manthan Logistics Private Limited, Telangana, formerly Harbourly Electricals
const respond = (query: string, filters?: Filters) => {
  const r = search(query, filters);
  return { ...r, query, total: r.matches.length, closestTotal: r.closest.length };
};
const notice = (q: string) => noticeFor(respond(q));
const numbers = (q: string) => search(q).matches.map((m) => m.company.companyNumber);
const names = (q: string) => search(q).matches.map((m) => m.company.name);

describe("1. company numbers with the end missing", () => {
  it.each(["U16488TG1997PTC10068", "U16488TG1997PTC1006", "CIN: U16488TG1997PTC10068", "Manthan Logistics U16488TG1997PTC10068"])(
    "%s",
    (q) => {
      const { matches } = search(q);
      expect(matches.map((m) => m.company.companyNumber)).toEqual([CIN]);
      expect(matches[0]!.reason).toMatchObject({ type: "partial", field: "companyNumber" });
    },
  );

  it.each(Array.from({ length: 18 }, (_, i) => i + 4))("all 600 numbers cut to %i characters", (length) => {
    for (const c of companies) {
      const { matches } = search(c.companyNumber.slice(0, length));
      const match = matches.find((m) => m.company === c);
      expect(match?.reason.type).toBe(length === 21 ? "exact_number" : "partial");
      if (length >= 18) expect(matches).toHaveLength(1);
    }
  });
});

describe("2. names around a company number", () => {
  it.each([
    `Invoice from Manthan Logistics Pvt Ltd CIN ${CIN} GSTIN 36AABCM1234C1Z5`,
    `Invoice from Mantan Logistics Pvt Ltd CIN ${CIN} GSTIN 36AABCM1234C1Z5`,
    `Manthan ${CIN}`,
    `manthn logistcs ${CIN}`,
  ])("no warning: %s", (q) => {
    expect(numbers(q)).toEqual([CIN]);
    expect(search(q).numberCheck).toBeNull();
    expect(notice(q)).toBeNull();
  });

  it("accepts the old name inside longer text, and says Formerly", () => {
    const q = `Invoice from Harbourly Electricals Pvt Ltd CIN ${CIN} GSTIN 36AABCM1234C1Z5`;
    expect(numbers(q)).toEqual([CIN]);
    expect(notice(q)?.title).toBe("Formerly Harbourly Electricals Private Limited");
  });

  it.each([`Regd CIN - ${CIN}`, `Vasundhra ${CIN}`, `Zomato ${CIN}`, `Invoice GSTIN 36AABCM1234C1Z5 ${CIN}`])(
    "shows only the company, and could not confirm: %s",
    (q) => {
      expect(numbers(q)).toEqual([CIN]);
      expect(notice(q)?.title).toBe("We couldn’t confirm the name");
      expect(notice(q)?.warning).toBeFalsy();
    },
  );

  it.each([
    `Harbourly Trading Pvt Ltd ${CIN}`,
    `Harbourly Trading ${CIN}`,
    `Invoice from Harbourly Trading Pvt Ltd CIN ${CIN} GSTIN 36AABCM1234C1Z5`,
    `Vasundhra Chemicals ${CIN}`,
    `Manthan Logistics Limited ${CIN}`,
    `Manthan Logistics India Pvt Ltd ${CIN}`,
    `Invoice from Manthan Logistics India Pvt Ltd ${CIN}`,
  ])("warns, because it is another company's name: %s", (q) => {
    expect(notice(q)).toMatchObject({ title: "The name and number don’t match", warning: true });
    expect(numbers(q)[0]).toBe(CIN);
    expect(numbers(q).length).toBeGreaterThan(1);
  });

  it("lets the right name win when the text names both", () => {
    expect(notice(`Manthan Logistics Pvt Ltd to Harbourly Trading Pvt Ltd ${CIN}`)).toBeNull();
  });
});

describe("3. a typed state that is not the company's", () => {
  const message = "This company is in Telangana, not Kerala";

  it.each([`${CIN} Kerala`, `${CIN} kerela`, `Manthan Logistics Pvt Ltd, Kerala ${CIN}`])("%s", (q) => {
    expect(numbers(q)).toEqual([CIN]);
    expect(notice(q)).toMatchObject({ title: message, warning: true });
  });

  it("adds it to another message instead of replacing that message", () => {
    expect(notice(`Harbourly Electricals Kerala ${CIN}`)).toMatchObject({
      title: "Formerly Harbourly Electricals Private Limited",
      detail: expect.stringContaining(message),
    });
    expect(notice(`Harbourly Trading Kerala ${CIN}`)?.detail).toContain(message);
  });

  it.each([`${CIN} Telangana`, `${CIN} Delhi Road, Telangana`, `Manthan Logistics ${CIN} KA`, `Manthan Logistics UP ${CIN}`])(
    "says nothing about states: %s",
    (q) => {
      expect(search(q).stateCheck).toBeNull();
    },
  );
});

describe("4. words around a name", () => {
  it.each([
    ["Manthan Logistics Active", ["Active"]],
    ["find Manthan Logistics", ["find"]],
    ["Manthan Logistics company details", ["company details"]],
    ["Manthan Logistics Under Liquidation", ["Under Liquidation"]],
    ["Manthan Logistics strike-off", ["strike-off"]],
  ])("%s", (q, leftOut) => {
    const r = search(q);
    expect(r.matches.map((m) => m.company)).toEqual(search("Manthan Logistics").matches.map((m) => m.company));
    expect(r.ignoredWords).toEqual(leftOut);
  });

  it.each([
    ["Manthan Logistics 1997", ["1997"]],
    ["Find Manthan Logistics Active 1997 company details", ["Find", "Active", "1997", "company details"]],
  ])("%s: the 1997 company first, the rest in their usual order", (q, leftOut) => {
    const r = search(q);
    const usual = search("Manthan Logistics").matches.map((m) => m.company.companyNumber);
    const from1997 = "U16488TG1997PTC100685";
    expect(r.matches.map((m) => m.company.companyNumber)).toEqual([from1997, ...usual.filter((n) => n !== from1997)]);
    expect(r.ignoredWords).toEqual(leftOut);
  });

  it.each([
    ["Active", "active companies"],
    ["Amalgamated", "amalgamated companies"],
    ["Strike Off", "struck off companies"],
    ["Under Liquidation", "companies under liquidation"],
  ])("points %s to the Status filter", (status, wording) => {
    expect(leftOutNote(respond(`Manthan Logistics ${status}`))).toBe(
      `Left out “${status}”. Use the Status filter to see only ${wording}.`,
    );
  });

  it("does not suggest a filter that is already on", () => {
    expect(leftOutNote(respond("Manthan Logistics Active", { status: "Active" }))).toBe("Left out “Active”.");
    expect(leftOutNote(respond("Manthan Logistics 1997"))).toBe("Left out “1997”.");
    expect(leftOutNote(respond("Manthan Logistics"))).toBeNull();
  });

  it("combines with a state", () => {
    const r = search("Manthan Logistics Telangana Active");
    expect(r.stateInText?.state).toBe("Telangana");
    expect(r.matches).toHaveLength(7);
    expect(search("Karnataka Active").matches).toHaveLength(62);
  });

  it("reads 'pvt ldt' as Private Limited", () => {
    const { matches } = search("Vasundhra Chemicals pvt ldt");
    expect(matches.map((m) => m.reason.type)).toEqual(Array(5).fill("exact_name"));
  });

  it.each(["Zomato Active", "find Zomato", "Zomato 2019", "Zomato company details", "Active", "2019",
    "Manthan 1899x Logistics", "Manthan Logistics 1899", "Manthan Logistics 2100"])("%s: still no match", (q) => {
    expect(search(q)).toMatchObject({ status: "no_match", matches: [] });
  });
});

describe("5. a last word that is only half typed", () => {
  it("manthan l: Logistics companies, not everything that is Limited", () => {
    const { matches } = search("manthan l");
    expect(matches).toHaveLength(search("manthan logistics").matches.length);
    for (const m of matches) {
      expect(m.reason.field === "oldName" ? m.company.oldName : m.company.name).toMatch(/^Manthan Logistics /);
    }
  });

  it("vasundhra p: Packaging companies, not everything that is Private", () => {
    for (const { company, reason } of search("vasundhra p").matches) {
      expect(reason.field === "oldName" ? company.oldName : company.name).toMatch(/^Vasundhra Packaging /);
    }
  });

  it.each([
    ["manthan logistics l", 7],
    ["manthan logistics lim", 7],
    ["manthan logistics p", 6],
    ["manthan logistics priv", 6],
  ])("%s still finds Manthan Logistics", (q, count) => {
    expect(names(q)).toHaveLength(count);
    for (const name of names(q)) expect(name).toMatch(/^Manthan Logistics /);
  });

  it("devgiri l keeps the list on screen when no name word starts with L", () => {
    const usesL = companies.some((c) => [c.name, c.oldName].some((n) => /^Devgiri L/.test(n ?? "")));
    if (!usesL) expect(names("devgiri l").length).toBeGreaterThan(20);
    expect(names("manthan lim").length).toBeGreaterThan(20);
  });
});
