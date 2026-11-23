import { CREDITS, LABELS, type IconTag } from "@/components/tags/tags";
import { translations } from "@/i18n/translations";
import type { Locale } from "@/server/core/domain/locale-rules";

type CreditListProps = { locale: Locale };

function CreditList({ locale }: CreditListProps) {
  const t = translations[locale].credits;
  // every key of CREDITS is a tag of tags.ts
  const credits = Object.entries(CREDITS) as [
    IconTag,
    (typeof CREDITS)[keyof typeof CREDITS],
  ][];

  return (
    <ul className="space-y-4">
      {credits.map(([tag, credit]) => (
        <li key={tag} className="flex items-center gap-4">
          {/* img instead of Image: no optimization needed */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/tags/${tag}.svg`}
            alt=""
            width={32}
            height={32}
            className="rounded-lg"
          />
          <div>
            <p className="h3">{LABELS[tag]}</p>
            <p className="text-sm text-muted">
              {t.author}: {credit.author} · {t.license}:{" "}
              <a
                href={credit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link text-ink"
              >
                {credit.license}
              </a>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export { CreditList };
