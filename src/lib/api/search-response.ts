import type { SearchResult } from "../search";

/** What GET /api/search returns. Shared by the route and the page. */
export interface SearchResponse extends SearchResult {
  /** The text these results are for, so the page never mislabels late answers. */
  query: string;
  /** Counts before `limit` was applied. */
  total: number;
  closestTotal: number;
}

export interface ErrorResponse {
  error: { code: string; message: string };
}
