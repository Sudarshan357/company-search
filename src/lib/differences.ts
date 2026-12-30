import type { Company } from "./companies/types";

export type FactName = "state" | "year" | "status" | "capital";

/** The facts that tell company b apart from company a. */
export function differences(a: Company, b: Company): Set<FactName> {
  const found = new Set<FactName>();
  if (a.state !== b.state) found.add("state");
  if (a.incorporated.slice(0, 4) !== b.incorporated.slice(0, 4)) found.add("year");
  if (a.status !== b.status) found.add("status");
  if (a.paidUpCapitalInr !== b.paidUpCapitalInr) found.add("capital");
  return found;
}
