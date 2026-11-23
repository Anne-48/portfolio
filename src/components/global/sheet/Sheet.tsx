"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath } from "@/i18n/paths";
import type { Locale } from "@/server/core/domain/locale-rules";
import { SECTIONS, findSection } from "../sections";

type SheetProps = {
  locale: Locale;
  children: React.ReactNode;
};

// the page itself: its color follows the active tab
function Sheet({ locale, children }: SheetProps) {
  const pathname = usePathname();
  const color = (findSection(pathname) ?? SECTIONS[0]).color;

  return (
    <main
      className={`relative min-h-[60vh] space-y-8 rounded-2xl rounded-tr-none p-6 pb-16 sm:p-10 sm:pb-16 ${color}`}
    >
      {children}
      <Link
        href={localePath(locale)}
        className="absolute right-4 bottom-4 rounded-md border border-ink bg-white/60 px-2 py-0.5 text-sm"
      >
        Anne48
      </Link>
    </main>
  );
}

export { Sheet };
