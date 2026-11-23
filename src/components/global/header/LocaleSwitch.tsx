"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, type Locale } from "@/server/core/domain/locale-rules";

type LocaleSwitchProps = { locale: Locale };

// links to the same page in the other locale
function LocaleSwitch({ locale }: LocaleSwitchProps) {
  const pathname = usePathname();
  const other = LOCALES.find(item => item !== locale) ?? locale;

  // pathname always starts with the current locale, like /pt/projects
  const href = pathname.replace(`/${locale}`, `/${other}`);

  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      className="inline-block border border-accent px-1 py-0.4 text-sm transition-colors hover:bg-accent hover:text-canvas"
    >
      {other.toUpperCase()}
    </Link>
  );
}

export { LocaleSwitch };
