import companies from "../../data/companies.json";
import { createSearch } from "../search";
import type { Company } from "./types";

// Built once per server process. The JSON was checked when it was generated.
let search: ReturnType<typeof createSearch> | undefined;

export function getSearch() {
  search ??= createSearch(companies as Company[]);
  return search;
}
