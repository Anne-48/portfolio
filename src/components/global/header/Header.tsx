import { translations } from "@/i18n/translations";
import type { Locale } from "@/server/core/domain/locale-rules";
import { LocaleSwitch } from "./LocaleSwitch";
import { NavLinks } from "./NavLinks";

type HeaderProps = { locale: Locale };

function Header({ locale }: HeaderProps) {
  return (
    <header>
      {/* links in the middle, language switch on the right */}
      <nav className="flex flex-wrap items-center justify-center gap-x-6 text-lg text-accent sm:grid sm:grid-cols-[1fr_auto_1fr]">
        <div className="flex flex-wrap justify-center gap-x-6 sm:col-start-2">
          <NavLinks locale={locale} labels={translations[locale].nav} />
        </div>
        <div className="w-full text-right sm:col-start-3 sm:w-auto sm:justify-self-end">
          <LocaleSwitch locale={locale} />
        </div>
      </nav>
    </header>
  );
}

export { Header };
