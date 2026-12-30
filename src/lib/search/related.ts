import type { Company } from "../companies/types";
import { parseName } from "./normalize";

/** Closest first. "similar" differs only by legal ending or the word India. */
const RELATIONS = ["same_name", "similar_name", "former_name"] as const;

export interface RelatedCompany {
  company: Company;
  relation: (typeof RELATIONS)[number];
}

export interface Related {
  similar: RelatedCompany[];
  /** Other companies whose name today is this company's old name. */
  oldNameNowUsedBy: Company[];
}

const fullName = (name: string) => parseName(name).words.join(" ");
const withoutIndia = (name: string) =>
  parseName(name).base.split(" ").filter((word) => word !== "india").join(" ");
const sortText = (c: Company) => [c.name, c.state, c.incorporated, c.companyNumber].join("|");

export function createRelated(companies: readonly Company[]) {
  const entries = companies
    .map((company) => ({
      company,
      full: fullName(company.name),
      core: withoutIndia(company.name),
      old: company.oldName ? fullName(company.oldName) : null,
    }))
    .sort((a, b) => (sortText(a.company) < sortText(b.company) ? -1 : 1));

  return function related(company: Company): Related {
    const full = fullName(company.name);
    const core = withoutIndia(company.name);
    const old = company.oldName ? fullName(company.oldName) : null;
    const others = entries.filter((e) => e.company.companyNumber !== company.companyNumber);

    const similar = others.flatMap((e): RelatedCompany[] => {
      if (e.full === full) return [{ company: e.company, relation: "same_name" }];
      if (e.core === core) return [{ company: e.company, relation: "similar_name" }];
      if (e.old === full) return [{ company: e.company, relation: "former_name" }];
      return [];
    });
    // The sort is stable, so ties keep their name, state and date order.
    const words = (r: RelatedCompany) => parseName(r.company.name).base.split(" ").length;
    similar.sort(
      (a, b) =>
        RELATIONS.indexOf(a.relation) - RELATIONS.indexOf(b.relation) || words(a) - words(b),
    );

    return {
      similar,
      oldNameNowUsedBy: old ? others.filter((e) => e.full === old).map((e) => e.company) : [],
    };
  };
}
