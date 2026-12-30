import { SearchPage } from "../components/search-page";
import { STATE_CODES, STATUSES } from "../lib/companies/types";

type Params = Record<string, string | string[] | undefined>;

export default async function Page({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const read = (name: string) => {
    const value = params[name];
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };
  // A link can carry anything, so unknown filters are dropped.
  const known = (value: string, allowed: readonly string[]) => (allowed.includes(value) ? value : "");

  return (
    <SearchPage
      initialText={read("q")}
      initialState={known(read("state"), Object.keys(STATE_CODES))}
      initialStatus={known(read("status"), STATUSES)}
    />
  );
}
