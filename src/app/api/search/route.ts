import { parseSearchRequest, RequestError } from "../../../lib/api/search-request";
import type { ErrorResponse, SearchResponse } from "../../../lib/api/search-response";
import { getSearch } from "../../../lib/companies/service";

function errorResponse(status: number, code: string, message: string) {
  const body: ErrorResponse = { error: { code, message } };
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  try {
    const { query, filters, limit } = parseSearchRequest(new URL(request.url).searchParams);
    const result = getSearch()(query, filters);
    const body: SearchResponse = {
      ...result,
      query,
      total: result.matches.length,
      closestTotal: result.closest.length,
      matches: result.matches.slice(0, limit),
      closest: result.closest.slice(0, limit),
    };
    // The data only changes when the site is redeployed.
    return Response.json(body, { headers: { "Cache-Control": "public, max-age=60, s-maxage=3600" } });
  } catch (error) {
    if (error instanceof RequestError) return errorResponse(400, error.code, error.message);
    console.error("Search failed", error);
    return errorResponse(500, "server_error", "Something went wrong on our side. Please try again.");
  }
}
