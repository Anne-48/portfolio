import type { Locale } from "@/server/core/domain/locale-rules";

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

export { pageAlternates };
