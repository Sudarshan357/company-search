import { SearchPage } from "../components/search-page";
import { getStats } from "../lib/companies/service";

// Rendered per request, so a shared search link arrives with its text and filters filled in.
export const dynamic = "force-dynamic";

export default function Page() {
  return <SearchPage states={getStats().states} />;
}
