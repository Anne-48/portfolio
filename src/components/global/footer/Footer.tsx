import Link from "next/link";
import { localePath } from "@/i18n/paths";
import { translations } from "@/i18n/translations";
import type { Locale } from "@/server/core/domain/locale-rules";
import { EMAIL, GITHUB, LINKEDIN } from "../links";

type FooterProps = { locale: Locale };

function Footer({ locale }: FooterProps) {
  const t = translations[locale].footer;

  return (
    <footer className="mt-16 space-y-4 border-t border-line pt-6 text-sm text-muted">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-lg">
        <p>{t.madeBy}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
        </ul>
      </div>
      {/* the credits are a legal note, so they get their own smaller line */}
      <p className="text-xs">
        <Link
          href={localePath(locale, "/credits")}
          className="underline-offset-4 hover:underline"
        >
          {t.credits}
        </Link>
      </p>
    </footer>
  );
}

export { Footer };
