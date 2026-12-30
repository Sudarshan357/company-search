import data from "../../data/companies.json";
import { createSearch } from "../search";
import { createRelated } from "../search/related";
import type { Company, State } from "./types";

// The JSON was checked when it was generated from companies.csv.
const companies = data as Company[];

// Built once per server process, on first use.
let search: ReturnType<typeof createSearch> | undefined;
let related: ReturnType<typeof createRelated> | undefined;

export function getSearch() {
  search ??= createSearch(companies);
  return search;
}

export function getRelated(company: Company) {
  related ??= createRelated(companies);
  return related(company);
}

export const getAllCompanies = (): readonly Company[] => companies;

/** For the header and the home page, so the numbers always match the data. */
export function getStats() {
  const perState = new Map<State, number>();
  for (const { state } of companies) perState.set(state, (perState.get(state) ?? 0) + 1);
  return {
    companies: companies.length,
    states: [...perState].sort(([a], [b]) => a.localeCompare(b)),
  };
}

export const getCompany = (companyNumber: string) =>
  companies.find((c) => c.companyNumber === companyNumber);
