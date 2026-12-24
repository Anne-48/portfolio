import Image from "next/image";
import Link from "next/link";
import { TagList } from "@/components/tags/TagList";
import { localePath } from "@/i18n/paths";
import type { Locale } from "@/server/core/domain/locale-rules";
import type { Project } from "@/server/core/domain/project-types";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  // above the fold: load the image right away, it is the LCP
  eager?: boolean;
};

// url section of each kind of project
const SECTION = { project: "projects", "side-quest": "side-quests" } as const;

function ProjectCard({ project, locale, eager = false }: ProjectCardProps) {
  const { slug, kind, name, short, image, tags } = project;

  return (
    <article className="relative flex h-full flex-col gap-4 rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent/60">
      {image.src && (
        <div className="relative aspect-video overflow-hidden rounded-lg">
          <Image
            src={image.src}
            alt={image.alt ?? ""}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
          />
        </div>
      )}
      <h3 className="h3">
        <Link
          href={localePath(locale, `/${SECTION[kind]}/${slug}`)}
          className="link after:absolute after:inset-0 after:rounded-lg"
        >
          {name}
        </Link>
      </h3>
      <p className="text-sm text-ink/80">{short}</p>
      <TagList tags={tags} locale={locale} />
    </article>
  );
}

export { ProjectCard };
