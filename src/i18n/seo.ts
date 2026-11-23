import {
  DEFAULT_LOCALE,
  type Locale,
} from "@/server/core/domain/locale-rules";
import { localePath } from "./paths";

const SITE_URL = "https://anne48.dev";

// canonical and hreflang of a page, path like "/about" ("" for the home)
function pageAlternates(locale: Locale, path: string) {
  return {
    canonical: localePath(locale, path),
    languages: {
      pt: localePath("pt", path),
      en: localePath("en", path),
      "x-default": localePath(DEFAULT_LOCALE, path),
    },
  };
}

export { SITE_URL, pageAlternates };
