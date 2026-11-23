"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath } from "@/i18n/paths";
import type { Translations } from "@/i18n/translations";
import type { Locale } from "@/server/core/domain/locale-rules";
import { SECTIONS, findSection } from "../sections";

type NavLinksProps = {
  locale: Locale;
  labels: Translations["nav"];
};

// the active page has an underline
function NavLinks({ locale, labels }: NavLinksProps) {
  const pathname = usePathname();
  const current = findSection(pathname);

  return (
    <>
      {SECTIONS.map(section => {
        const active = section === current;

        return (
          <Link
            key={section.key}
            href={localePath(locale, section.path)}
            aria-current={active ? "page" : undefined}
            className={`inline-block py-1.5 underline-offset-4 hover:text-ink ${
              active ? "underline" : ""
            }`}
          >
            {labels[section.key]}
          </Link>
        );
      })}
    </>
  );
}

export { NavLinks };
