"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, splitPath } from "@/i18n/paths";
import { LOCALES, type Locale } from "@/server/core/domain/locale-rules";

type LocaleSwitchProps = { locale: Locale };

// each language is named in itself, so the hint is clear in any page
const NAMES: Record<Locale, string> = { pt: "Português", en: "English" };

// shows the current language and links to the same page in the other one
function LocaleSwitch({ locale }: LocaleSwitchProps) {
  const pathname = usePathname();
  const other = LOCALES.find(item => item !== locale) ?? locale;

  // same page in the other language, /projects becomes /en/projects and back
  const href = localePath(other, splitPath(pathname).path);

  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      title={NAMES[other]}
      aria-label={NAMES[other]}
      className="inline-block border border-accent px-2.5 py-1 text-sm transition-colors hover:bg-accent hover:text-canvas"
    >
      {locale.toUpperCase()}
    </Link>
  );
}

export { LocaleSwitch };
