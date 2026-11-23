import { TrackedLink } from "@/components/analytics/TrackedLink";
import { LABELS } from "@/components/tags/tags";
import { localePath } from "@/i18n/paths";
import { translations } from "@/i18n/translations";
import type { Locale } from "@/server/core/domain/locale-rules";
import { SKILLS } from "./skills-data";

type SkillsProps = { locale: Locale };

function Skills({ locale }: SkillsProps) {
  const t = translations[locale].skills;

  return (
    <section className="space-y-6">
      <h2 className="h2">{t.title}</h2>
      {SKILLS.map(({ group, tags }) => (
        <div
          key={group}
          className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-5"
        >
          <h3 className="label sm:pt-2">{t.groups[group]}</h3>
          <ul className="-ml-1 flex flex-wrap gap-0.5 [&_img]:size-7 [&_img]:rounded-lg">
            {tags.map(tag => (
              <li key={tag}>
                {/* each icon opens the explore page filtered by that tag */}
                <TrackedLink
                  href={`${localePath(locale, "/explore")}?tags=${tag}`}
                  event={{ type: "tag", tag, origin: "home_icon" }}
                  className="block rounded-lg p-1 transition-colors hover:bg-white/10"
                >
                  {/* img instead of Image: no optimization needed */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/tags/${tag}.svg`}
                    alt={LABELS[tag]}
                    title={LABELS[tag]}
                    width={28}
                    height={28}
                  />
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export { Skills };
