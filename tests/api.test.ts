import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "../src/app/api/search/route";
import * as service from "../src/lib/companies/service";

const get = async (query: string) => {
  const response = await GET(new Request(`http://localhost/api/search${query}`));
  return { response, body: await response.json() };
};
const params = (p: Record<string, string>) => `?${new URLSearchParams(p)}`;

afterEach(() => vi.restoreAllMocks());

describe("GET /api/search", () => {
  it("returns matches with the reason for each", async () => {
    const { response, body } = await get(params({ q: "Everline Foods" }));
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toContain("max-age");
    expect(body).toMatchObject({ query: "Everline Foods", status: "ok", total: 1 });
    expect(body.matches[0]).toMatchObject({
      company: { companyNumber: "U91543WB1991PTC100411" },
      reason: { type: "exact_old_name", message: "Formerly Everline Foods Pvt Ltd" },
    });
  });

  it("applies filters and reports what they hide", async () => {
    const { body } = await get(params({ q: "Kaveriya Trading Pvt Ltd", state: "Karnataka", status: "Active" }));
    expect(body).toMatchObject({ total: 1, hiddenByFilters: 4 + 1, exactNameCount: 5 });
  });

  it("treats blank filters as no filter", async () => {
    const { body } = await get("?q=Everline+Foods&state=&status=");
    expect(body.total).toBe(1);
  });

  it("limits the page but reports the full total", async () => {
    const { body } = await get(params({ q: "india", limit: "10" }));
    expect(body.matches).toHaveLength(10);
    expect(body.total).toBeGreaterThan(200);
  });

  it("keeps closest names out of matches", async () => {
    const { body } = await get(params({ q: "Kaveriya Traders" }));
    expect(body).toMatchObject({ status: "no_match", matches: [], total: 0, closestTotal: 6 });
    expect(body.closest).toHaveLength(6);
  });

  it.each([
    ["", "missing_query"],
    ["?q=", "missing_query"],
    ["?q=%20%20", "missing_query"],
    [params({ q: "a".repeat(500) }), "query_too_long"],
    [params({ q: "x", state: "Goa" }), "unknown_state"],
    [params({ q: "x", state: "toString" }), "unknown_state"],
    [params({ q: "x", status: "Closed" }), "unknown_status"],
    [params({ q: "x", limit: "0" }), "bad_limit"],
    [params({ q: "x", limit: "99999" }), "bad_limit"],
    [params({ q: "x", limit: "ten" }), "bad_limit"],
    ["?q=a&q=b", "repeated_parameter"],
  ])("rejects %s with 400 %s", async (query, code) => {
    const { response, body } = await get(query);
    expect(response.status).toBe(400);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(body.error.code).toBe(code);
    expect(body.error.message).toBeTruthy();
  });

  it("symbols are a normal answer, not an error", async () => {
    const { response, body } = await get(params({ q: "@#$%" }));
    expect(response.status).toBe(200);
    expect(body.status).toBe("no_searchable_text");
  });

  it("hides internal details when something breaks", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(service, "getSearch").mockImplementation(() => {
      throw new Error("secret detail");
    });
    const { response, body } = await get(params({ q: "Zomato" }));
    expect(response.status).toBe(500);
    expect(body.error.code).toBe("server_error");
    expect(JSON.stringify(body)).not.toContain("secret");
  });
});
