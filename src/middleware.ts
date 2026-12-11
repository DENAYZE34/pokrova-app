import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// script-src stays nonce-less ('self' + 'unsafe-inline') rather than
// per-request-nonce: most routes here are statically prerendered at build
// time, so their inline hydration bootstrap scripts (Next/Turbopack's
// `__next_f.push(...)` calls) never carry a nonce. A nonce-only policy
// blocks those scripts outright (nonce-source makes browsers ignore
// 'unsafe-inline' per the CSP3 spec), which silently prevents React from
// ever hydrating, with no console error. Same documented tradeoff as
// style-src below.
export function middleware(request: NextRequest) {
  const isProd = process.env.NODE_ENV === "production";

  const csp = isProd
    ? "default-src 'self'; script-src 'self' 'unsafe-inline'; " +
      "style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'; " +
      "font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; " +
      "frame-ancestors 'none'; form-action 'self'"
    : "";

  const requestHeaders = new Headers(request.headers);
  if (isProd) requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (isProd) response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    // Skip static assets and image optimization; run on every page/route request
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
