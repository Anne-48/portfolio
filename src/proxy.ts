import { NextResponse, type NextRequest } from "next/server";
import { localePath } from "@/i18n/paths";
import { DEFAULT_LOCALE, isLocale } from "@/server/core/domain/locale-rules";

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
    url.pathname = localePath(DEFAULT_LOCALE);
    url.search = "";
    // the tracker reads this and then removes it from the address bar
    url.searchParams.set("ref", source);
    return NextResponse.redirect(url);
  }

  const first = pathname.split("/")[1];

  // the default locale has no prefix, so /pt/projects goes to /projects
  if (first === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(`/${DEFAULT_LOCALE}`.length) || "/";
    return NextResponse.redirect(url);
  }

  // other locales already have their prefix (/en/projects)
  if (isLocale(first)) return NextResponse.next();

  // no prefix: the page lives in the default locale, the address stays as it is
  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

// skips next internals and any path with a file extension (robots.txt, images)
export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
};

export { proxy };
