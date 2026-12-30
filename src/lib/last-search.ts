import type { SearchResponse } from "./api/search-response";

/**
 * Remembers the last search in this tab, so going back from a company shows the
 * same results at once and the browser can return to the same scroll position.
 */
interface LastResult {
  apiParams: string;
  data: SearchResponse;
}

let lastResult: LastResult | null = null;
let lastLimit: { pageParams: string; limit: number } | null = null;
const STORAGE_KEY = "last-search";

export const rememberResult = (apiParams: string, data: SearchResponse) => {
  lastResult = { apiParams, data };
};
export const recallResult = (apiParams: string) =>
  lastResult?.apiParams === apiParams ? lastResult.data : null;

export const rememberLimit = (pageParams: string, limit: number) => {
  lastLimit = { pageParams, limit };
};
export const recallLimit = (pageParams: string) =>
  lastLimit?.pageParams === pageParams ? lastLimit.limit : null;

/** The address part survives a reload. Storage can be blocked, which is fine. */
export function rememberPageParams(pageParams: string) {
  try {
    sessionStorage.setItem(STORAGE_KEY, pageParams);
  } catch {}
}
export function recallPageParams(): string {
  try {
    return sessionStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function toPageParams(search: { text: string; state: string; status: string }): string {
  const params = new URLSearchParams();
  if (search.text.trim()) params.set("q", search.text.trim());
  if (search.state) params.set("state", search.state);
  if (search.status) params.set("status", search.status);
  return params.toString();
}
