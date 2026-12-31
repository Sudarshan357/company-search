import { describe, expect, it } from "vitest";
import { STEPS, TIP } from "../src/components/search-help";
import { getAllCompanies, getSearch } from "../src/lib/companies/service";
import { noticeFor } from "../src/lib/notice";
import type { SearchResponse } from "../src/lib/api/search-response";

/** Each sentence in the help panel, tried on the real search. */
const search = (text: string) => getSearch()(text, {});
const words = [...STEPS.flat(), TIP].join(" ");

describe("the help panel tells the truth", () => {
  it("finds a name, an old name, part of a name and a company number", () => {
    expect(words).toContain("A name, an old name, part of a name or a company number.");
    const reason = (text: string) => search(text).matches[0]?.reason.type;
    expect(reason("Udayan Healthcare Limited")).toBe("exact_name");
    expect(reason("Everline Foods")).toBe("exact_old_name");
    expect(reason("Udayan")).toBe("partial");
    expect(reason("U86586MH2014PLC102740")).toBe("exact_number");
  });

  it("puts exact names first, and current before old when they match equally well", () => {
    expect(words).toContain("Exact names come first.");
    expect(words).toContain("the current name comes before the old one");
    const fields = (text: string) =>
      search(text).matches.map(
        (m) => `${m.reason.type === "partial" ? "partial" : "exact"} ${m.reason.field}`,
      );
    expect([...new Set(fields("Udayan Healthcare Limited"))]).toEqual(["exact name", "exact oldName"]);
    expect([...new Set(fields("Udayan"))]).toEqual(["partial name", "partial oldName"]);
  });

  it("only looks for mistakes when nothing matches, and says so", () => {
    expect(words).toContain("We correct spelling and missing spaces, and tell you when we do.");
    expect(search("Kaveriya Trading").matches.every((m) => m.reason.type !== "misspelling")).toBe(true);
    for (const text of ["kaveria trading", "vasundhrachemicals"]) {
      const found = search(text);
      expect(found.matches.every((m) => m.reason.type === "misspelling")).toBe(true);
      expect(noticeFor({ ...found, query: text } as SearchResponse)?.title).toMatch(/^Showing results for/);
    }
  });

  it("knows different companies that share a name", () => {
    expect(words).toContain("Different companies can share a name.");
    expect(new Set(getAllCompanies().map((c) => c.name)).size).toBeLessThan(getAllCompanies().length);
  });

  it("puts a typed state or year first", () => {
    expect(TIP).toContain("Add a state or year to see those companies first, like Yashodeep Agro 1985.");
    const years = search("Yashodeep Agro 1985").matches.map((m) => m.company.incorporated.slice(0, 4));
    expect(years[0]).toBe("1985");
    expect(years.lastIndexOf("1985")).toBe(years.filter((y) => y === "1985").length - 1);
    expect(search("Vasundhra Chemicals Kerala").matches[0]?.company.state).toBe("Kerala");
  });
});
