import { describe, expect, it } from "vitest";
import type { SearchResponse } from "../src/lib/api/search-response";
import { getSearch } from "../src/lib/companies/service";
import type { Filters } from "../src/lib/search";
import { sameNameStates } from "../src/lib/same-name-states";

const statesFor = (query: string, filters: Filters = {}) => {
  const states = sameNameStates(getSearch()(query, filters) as SearchResponse);
  return Object.fromEntries(states.map((s) => [s.state, s.count]));
};

describe("the states to choose from", () => {
  const manthan = { Karnataka: 1, Maharashtra: 1, Rajasthan: 1, Telangana: 2 };

  it("counts the companies that share the exact name", () => {
    const states = statesFor("Manthan Logistics Private Limited");
    expect(states).toEqual(manthan);
    expect(Object.keys(states)).toEqual(Object.keys(manthan));
  });

  it("follows the Status filter", () => {
    expect(statesFor("Manthan Logistics Private Limited", { status: "Active" })).toEqual({
      Karnataka: 1,
      Rajasthan: 1,
      Telangana: 2,
    });
  });

  it.each([
    ["two companies share it", "Udayan Healthcare Limited"],
    ["the names have different endings", "Manthan Logistics"],
    ["a state was typed", "Manthan Logistics Private Limited Telangana"],
    ["it is only part of a name", "Manthan"],
    ["nothing matches", "Zomato"],
  ])("offers none when %s", (_, query) => {
    expect(statesFor(query)).toEqual({});
  });
});
