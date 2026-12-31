import type { Metadata } from "next";
import { BackToHome } from "../../components/back-to-home";
import { BackToSearch } from "../../components/back-to-search";
import { pageWidth, titleStyle } from "../../components/page-top";
import { SavedCompanies } from "../../components/saved-companies";
import { getAllCompanies } from "../../lib/companies/service";

export const metadata: Metadata = { title: "Saved companies" };

export default function SavedPage() {
  return (
    <main>
      <div className={`${pageWidth} pt-3 pb-12 md:pt-6`}>
        <div className="flex flex-wrap gap-x-6">
          <BackToHome />
          <BackToSearch onlyResults />
        </div>
        <h1 className={`mt-2 ${titleStyle}`}>Saved companies</h1>
        <p className="mt-2 text-muted">Saved only on this device.</p>
        <SavedCompanies all={getAllCompanies()} />
      </div>
    </main>
  );
}
