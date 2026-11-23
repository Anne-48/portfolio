import {
  DEFAULT_LOCALE,
  isLocale,
  type Locale,
} from "@/server/core/domain/locale-rules";

// url of a page, path like "/about" ("" for the home)
// the default locale has no prefix (/about), the others do (/en/about)
function localePath(locale: Locale, path = ""): string {
  if (locale === DEFAULT_LOCALE) return path === "" ? "/" : path;
  return `/${locale}${path}`;
}

// the opposite: takes the locale off an address, the home has path ""
function splitPath(pathname: string): { locale: Locale; path: string } {
  const [, first = "", ...rest] = pathname.split("/");

  if (isLocale(first)) {
    const path = rest.join("/");
    return { locale: first, path: path === "" ? "" : `/${path}` };
  }
  return { locale: DEFAULT_LOCALE, path: pathname === "/" ? "" : pathname };
}

export { localePath, splitPath };
