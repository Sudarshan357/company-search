import type { Company } from "./types";

const sortText = (c: Company) => [c.name, c.state, c.incorporated, c.companyNumber].join("|");

/** The same order as the search uses for lists with no best match. */
export const aToZ = (companies: readonly Company[]): Company[] =>
  [...companies].sort((a, b) => (sortText(a) < sortText(b) ? -1 : 1));
