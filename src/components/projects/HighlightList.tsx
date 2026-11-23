import Image from "next/image";
import Link from "next/link";
import { TagList } from "@/components/tags/TagList";
import { localePath } from "@/i18n/paths";
import type { Locale } from "@/server/core/domain/locale-rules";
import type { Project } from "@/server/core/domain/project-types";

type HighlightListProps = {
  projects: Project[];
  locale: Locale;
};

// url section of each kind of project
const SECTION = { project: "projects", "side-quest": "side-quests" } as const;

// one row per project: the image on the left, the project on the right
function HighlightList({ projects, locale }: HighlightListProps) {
  return (
    <ul className="space-y-12">
      {projects.map(({ slug, kind, name, short, image, tags }) => {
        const href = localePath(locale, `/${SECTION[kind]}/${slug}`);

        return (
          <li
            key={slug}
            className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-5"
          >
            {/* no image, the column stays empty so the text keeps its place */}
            <div>
              {image.src && (
                <Link href={href} tabIndex={-1} aria-hidden>
                  <span className="relative block aspect-video overflow-hidden rounded-lg border border-line">
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 192px, 100vw"
                      className="object-cover"
                    />
                  </span>
                </Link>
              )}
            </div>
            <div className="space-y-3">
              <h3 className="h3">
                <Link href={href} className="link">
                  {name}
                </Link>
              </h3>
              <p className="text-ink/80">{short}</p>
              <TagList tags={tags} locale={locale} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export { HighlightList };
