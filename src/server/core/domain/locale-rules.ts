const LOCALES = ["pt", "en"] as const;

type Locale = (typeof LOCALES)[number];

// checks if a text is a supported locale
function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export { LOCALES, isLocale };
export type { Locale };
