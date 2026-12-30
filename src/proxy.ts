import { NextResponse, type NextRequest } from "next/server";

/**
 * Sends lower-case company links to the real address. This happens here, not in
 * the page, because pages are saved to disk: where file names ignore case, a saved
 * redirect would overwrite the company page it points to.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const number = pathname.slice("/company/".length);
  if (!/^[a-z0-9]{21}$/i.test(number) || number === number.toUpperCase()) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/company/${number.toUpperCase()}`;
  return NextResponse.redirect(url, 308);
}

export const config = { matcher: "/company/:number" };
