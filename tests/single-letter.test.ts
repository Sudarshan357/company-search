import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { createSearch } from "../src/lib/search";

const companies = parseCompaniesCsv(readFileSync("companies.csv", "utf8"));
const search = createSearch(companies);
const names = (q: string) => search(q).matches.map((m) => m.company.name);

describe("one letter", () => {
  it.each([
    ["C", 20],
    ["V", 31],
    ["N", 15],
  ])("%s lists the %i companies whose name today starts with it, A to Z", (letter, count) => {
    const r = search(letter);
    expect(r).toMatchObject({ status: "ok", startsWith: letter, hiddenByFilters: 0 });
    expect(names(letter)).toHaveLength(count);
    for (const n of names(letter)) expect(n[0]).toBe(letter);
    expect(names(letter)).toEqual([...names(letter)].sort());
  });

  it("covers every company once over the alphabet", () => {
    const all = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].flatMap((l) => search(l).matches);
    expect(new Set(all.map((m) => m.company.companyNumber)).size).toBe(companies.length);
    expect(all).toHaveLength(companies.length);
  });

  it("gives the same for capital, small and spaced letters", () => {
    expect(search("c")).toEqual(search("C"));
    expect(search(" c ")).toEqual(search("C"));
  });

  it("works with filters", () => {
    const inKerala = companies.filter((c) => c.name.startsWith("V") && c.state === "Kerala");
    const r = search("v", { state: "Kerala" });
    expect(r.matches).toHaveLength(inKerala.length);
    expect(r.hiddenByFilters).toBe(31 - inKerala.length);
    const active = companies.filter((c) => c.name.startsWith("V") && c.status === "Active");
    expect(search("v", { status: "Active" }).matches).toHaveLength(active.length);
  });

  it.each(["X", "x"])("%s: says no name starts with it, filters or not", (q) => {
    for (const filters of [{}, { state: "Kerala" } as const]) {
      expect(search(q, filters)).toMatchObject({
        status: "no_match",
        startsWith: "X",
        matches: [],
        closest: [],
      });
    }
  });
});

describe("other short searches", () => {
  it.each([
    ["the", "too_general"],
    ["private limited", "too_general"],
    ["5", "too_general"],
    ["&", "no_searchable_text"],
    [" ", "empty"],
  ])("%s: %s", (q, status) => {
    expect(search(q)).toMatchObject({ status, startsWith: null, matches: [] });
  });

  it("two letters are searched as before", () => {
    expect(search("ch").startsWith).toBeNull();
    expect(search("ch").matches.length).toBeGreaterThan(0);
  });
});
