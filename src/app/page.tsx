import { Opening } from "../components/opening";
import { SearchPage } from "../components/search-page";
import { getFirstCompanies, getStats } from "../lib/companies/service";

// Rendered per request, so a shared search link arrives with its text and filters filled in.
export const dynamic = "force-dynamic";

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, unknown>> }) {
  // Anything in the address means a shared link, which should show its results at once.
  const isPlainHome = Object.keys(await searchParams).length === 0;
  return (
    <>
      {isPlainHome && <Opening />}
      <SearchPage {...getStats()} first={getFirstCompanies(8)} />
    </>
  );
}
