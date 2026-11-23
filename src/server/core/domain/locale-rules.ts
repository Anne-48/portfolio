const LOCALES = ["pt", "en"] as const;

type Locale = (typeof LOCALES)[number];

// the locale of the urls without a prefix: /projects is pt, /en/projects is en
const DEFAULT_LOCALE: Locale = "pt";

// checks if a text is a supported locale
function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export { DEFAULT_LOCALE, LOCALES, isLocale };
export type { Locale };
