import type { Metadata } from "next";
import { BackToSearch } from "../../components/back-to-search";
import { CompanyList } from "../../components/company-list";
import { getAllCompanies } from "../../lib/companies/service";
import type { Company } from "../../lib/companies/types";

export const metadata: Metadata = { title: "All companies" };

/** The same order as the search uses for lists with no best match. */
const sortText = (c: Company) => [c.name, c.state, c.incorporated, c.companyNumber].join("|");

/** Everything, A to Z. Built ahead of time, so it needs no search. */
export default function AllCompaniesPage() {
  const companies = [...getAllCompanies()].sort((a, b) => (sortText(a) < sortText(b) ? -1 : 1));
  const sameName = new Map<string, number>();
  for (const { name } of companies) sameName.set(name, (sameName.get(name) ?? 0) + 1);
  const letters = [...new Set(companies.map((c) => c.name[0]!))];

  return (
    <main className="mx-auto w-full max-w-[79rem] px-4 pt-2 pb-12 md:px-8 md:pt-4">
      <BackToSearch />
      <h1 className="mt-2 text-[1.75rem] leading-tight font-semibold md:text-[2rem]">
        All {companies.length} companies
      </h1>
      {letters.map((letter, i) => (
        <CompanyList
          key={letter}
          title={letter}
          showColumns={i === 0}
          companies={companies
            .filter((c) => c.name[0] === letter)
            .map((company) => ({
              company,
              viaOldName: false,
              sameNameCount: sameName.get(company.name),
            }))}
        />
      ))}
    </main>
  );
}
