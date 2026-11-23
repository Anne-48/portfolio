import { NextResponse, type NextRequest } from "next/server";
import { isLocale, type Locale } from "@/server/core/domain/locale-rules";

// the site always opens in this locale
const DEFAULT_LOCALE: Locale = "pt";

// short links for the profiles, each one is counted as the source of the visit
const SHORT_LINKS: Record<string, string> = {
  "/c": "curriculo",
  "/g": "github",
  "/i": "instagram",
  "/l": "linkedin",
  "/rm": "readme",
};

function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const source = SHORT_LINKS[pathname];
  if (source) {
    const url = request.nextUrl.clone();
    url.pathname = `/${DEFAULT_LOCALE}`;
    url.search = "";
    // the tracker reads this and then removes it from the address bar
    url.searchParams.set("ref", source);
    return NextResponse.redirect(url);
  }

  // already has a locale prefix, nothing to do
  if (isLocale(pathname.split("/")[1])) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

// skips next internals and any path with a file extension (robots.txt, images)
export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};

export { proxy };
