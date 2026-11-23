import Image from "next/image";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { TagList } from "@/components/tags/TagList";
import type {
  Project,
  ProjectStatus,
  StackItem,
  StackLayer,
} from "@/server/core/domain/project-types";
import type { Locale } from "@/server/core/domain/locale-rules";

type Labels = {
  status: Record<ProjectStatus, string>;
  layers: Record<StackLayer, string>;
  highlights: string;
  stack: string;
  completed: string;
  live: string;
  openLink: string;
};

type Props = {
  project: Project;
  labels: Labels;
  locale: Locale;
};

// order of the stack groups on the page
const LAYERS: StackLayer[] = ["frontend", "backend", "database", "infra"];

function StatusBadge({ label }: { label: string }) {
  return (
    <span className="rounded border border-accent px-2 py-0.5 text-sm text-accent">
      {label}
    </span>
  );
}

function Highlights({ items, title }: { items: string[]; title: string }) {
  // nothing to show, no heading either
  if (items.length === 0) return null;

  return (
    <section className="space-y-4">
      <h2 className="h2">{title}</h2>
      <ul className="list-disc space-y-2 pl-5 marker:text-accent">
        {items.map(text => (
          <li key={text}>{text}</li>
        ))}
      </ul>
    </section>
  );
}

function Stack({
  items,
  title,
  layers,
}: {
  items: StackItem[];
  title: string;
  layers: Record<StackLayer, string>;
}) {
  if (items.length === 0) return null;

  return (
    <section className="space-y-6">
      <h2 className="h2">{title}</h2>
      {LAYERS.map(layer => {
        const inLayer = items.filter(item => item.layer === layer);
        // skip layers the project does not use
        if (inLayer.length === 0) return null;

        return (
          <div
            key={layer}
            className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-5"
          >
            <h3 className="label sm:pt-0.5">{layers[layer]}</h3>
            <ul className="space-y-3">
              {inLayer.map(item => (
                <li key={item.name}>
                  <span className="font-bold">{item.name}</span>
                  {item.language && (
                    <span className="text-muted"> ({item.language})</span>
                  )}
                  {item.comment && (
                    <p className="text-sm text-ink/80">{item.comment}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}

// the address without protocol and the final slash, d48.foo instead of https://d48.foo/
function showUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function Links({
  slug,
  links,
  labels,
}: {
  slug: string;
  links: Project["links"];
  labels: Pick<Labels, "live" | "openLink">;
}) {
  const items = [
    { label: labels.live, url: links.live, link: "live" as const },
    { label: labels.openLink, url: links.openLink, link: "repo" as const },
  ];

  if (!links.live && !links.openLink) return null;

  return (
    <ul className="space-y-2">
      {items.map(({ label, url, link }) =>
        url ? (
          <li
            key={label}
            className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-5"
          >
            <span className="label">{label}</span>
            <TrackedLink
              href={url}
              event={{ type: "project", slug, link }}
              target="_blank"
              rel="noopener noreferrer"
              className="link break-all"
            >
              {showUrl(url)}
            </TrackedLink>
          </li>
        ) : null,
      )}
    </ul>
  );
}

function ProjectDetails({ project, labels, locale }: Props) {
  const {
    slug,
    name,
    description,
    status,
    completed,
    links,
    image,
    highlights,
    stack,
    tags,
  } = project;

  return (
    <article className="space-y-10">
      {/* no image, the page starts at the title */}
      {image.src && (
        <div className="relative aspect-video overflow-hidden rounded-lg border border-line">
          <Image
            src={image.src}
            alt={image.alt ?? ""}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      )}

      <header className="space-y-3">
        <h1 className="h1">{name}</h1>
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge label={labels.status[status]} />
          {completed && (
            <span className="text-sm text-muted">
              {labels.completed}: {completed}
            </span>
          )}
        </div>
        <TagList tags={tags} locale={locale} />
      </header>

      <div className="max-w-2xl space-y-6">
        <p>{description}</p>
        <Links slug={slug} links={links} labels={labels} />
      </div>

      <Highlights items={highlights} title={labels.highlights} />
      <Stack items={stack} title={labels.stack} layers={labels.layers} />
    </article>
  );
}

export { ProjectDetails };
