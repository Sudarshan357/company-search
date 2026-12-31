import { useEffect, useMemo, useState } from "react";
import type { ErrorResponse, SearchResponse } from "../lib/api/search-response";
import { sameNameStates, type StateCount } from "../lib/same-name-states";
import type { SearchView } from "./use-search";

const NONE: StateCount[] = [];

/**
 * The states to choose from, counted without the State filter, so they all stay there after one is
 * picked. A link that arrives with a state already picked needs one more ordinary search for that.
 */
export function useSameNameStates({ phase, data }: SearchView, state: string, status: string): StateCount[] {
  const [known, setKnown] = useState<{ query: string; status: string; states: StateCount[] } | null>(null);
  const query = data?.query ?? "";
  const counted = useMemo(
    () => (phase === "done" && data && !state ? sameNameStates(data) : null),
    [phase, data, state],
  );
  const isKnown = known?.query === query && known.status === status;

  useEffect(() => {
    if (phase !== "done" || !query) return;
    if (counted) return setKnown({ query, status, states: counted });
    if (isKnown) return;
    const abort = new AbortController();
    const params = new URLSearchParams({ q: query, ...(status && { status }) });
    fetch(`/api/search?${params}`, { signal: abort.signal })
      .then((response) => response.json() as Promise<SearchResponse | ErrorResponse>)
      .then((body) => "error" in body || setKnown({ query, status, states: sameNameStates(body) }))
      .catch(() => {}); // The buttons are extra. The State filter does the same.
    return () => abort.abort();
  }, [phase, query, status, counted, isKnown]);

  return counted ?? (known?.query === query ? known.states : NONE);
}
