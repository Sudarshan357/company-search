import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseCompaniesCsv } from "../src/lib/companies/parse-csv";
import { formatCapital, formatDate, formatRupees } from "../src/lib/format";
import { noticeFor } from "../src/lib/notice";
import { createSearch, type Filters } from "../src/lib/search";

const search = createSearch(parseCompaniesCsv(readFileSync("companies.csv", "utf8")));
const title = (query: string, filters?: Filters) => {
  const r = search(query, filters);
  return noticeFor({ ...r, query, total: r.matches.length, closestTotal: 0 })?.title ?? null;
};

describe("the notice above the results", () => {
  it.each([
    ["Vasundhra Chemicals Private Limited", "5 companies have this exact name"],
    ["Vasundhra Chemicals", "5 companies have this exact name"],
    ["Yashodeep Agro", "5 companies are called “Yashodeep Agro”, with different endings"],
    ["Udayan Healthcare Limited", "2 companies have this exact name"],
    ["kaveria trading", "Showing results for “Kaveriya Trading”"],
    ["Vasundhra Chemicals U24354DL2019PTC133219", "No company has this number, showing the closest one"],
    ["Everline Foods", "This is an old name of 1 company"],
    ["Rangoliya Steels Private Limited", "This is an old name of 3 companies"],
    ["Everline Steels Private Limited", "1 company has this name today"],
    ["U24354DL2019PTC133291", null],
    ["Manthan", null],
  ])("%s: %s", (query, expected) => expect(title(query)).toBe(expected));

  it("still counts twins that a filter hides", () => {
    expect(title("Vasundhra Chemicals", { state: "Delhi" })).toBe("5 companies have this exact name");
  });

  it("never calls a name old because a filter hid its current holders", () => {
    expect(title("Udayan Healthcare", { state: "Maharashtra" })).toBe(
      "4 companies are called “Udayan Healthcare”, with different endings",
    );
  });
});

describe("dates and capital", () => {
  it("writes dates and full amounts the Indian way", () => {
    expect(formatDate("2019-01-15")).toBe("15 January 2019");
    expect(formatRupees(14200000)).toBe("₹1,42,00,000");
  });

  it.each([
    [200000, "₹2 lakh"],
    [14200000, "₹1.42 crore"],
    [49900000, "₹4.99 crore"],
    [50000, "₹50,000"],
  ])("%d is %s", (rupees, text) => expect(formatCapital(rupees)).toBe(text));
});
