import data from "../../data/companies.json";
import { createSearch } from "../search";
import { createRelated } from "../search/related";
import type { Company } from "./types";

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

export const getCompany = (companyNumber: string) =>
  companies.find((c) => c.companyNumber === companyNumber);
