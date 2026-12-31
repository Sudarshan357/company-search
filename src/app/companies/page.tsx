import type { Metadata } from "next";
import { BackToHome } from "../../components/back-to-home";
import { BackToSearch } from "../../components/back-to-search";
import { CompanyList } from "../../components/company-list";
import { aToZ } from "../../lib/companies/a-to-z";
import { pageWidth, titleStyle } from "../../components/page-top";
import { getAllCompanies } from "../../lib/companies/service";

export const metadata: Metadata = { title: "All companies" };

/** Everything, A to Z. Built ahead of time, so it needs no search. */
export default function AllCompaniesPage() {
  const companies = aToZ(getAllCompanies());
  const sameName = new Map<string, number>();
  for (const { name } of companies) sameName.set(name, (sameName.get(name) ?? 0) + 1);
  const letters = [...new Set(companies.map((c) => c.name[0]!))];

  return (
    <main>
      <div className={`${pageWidth} pt-3 pb-12 md:pt-6`}>
        <div className="flex flex-wrap gap-x-6">
          <BackToHome />
          <BackToSearch onlyResults />
        </div>
        <h1 className={`mt-2 ${titleStyle}`}>All {companies.length} companies</h1>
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
      </div>
    </main>
  );
}
