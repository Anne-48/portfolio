import type { Locale } from "@/server/core/domain/locale-rules";

const SITE_URL = "https://anne48.dev";

// canonical and hreflang of a page, path like "/about" ("" for the home)
function pageAlternates(locale: Locale, path: string) {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      pt: `/pt${path}`,
      en: `/en${path}`,
      "x-default": `/pt${path}`,
    },
  };
}

export { SITE_URL, pageAlternates };
