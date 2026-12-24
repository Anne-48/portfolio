import Link from "next/link";
import { LABELS, type IconTag } from "@/components/tags/tags";
import { localePath } from "@/i18n/paths";
import { translations } from "@/i18n/translations";
import type { Locale } from "@/server/core/domain/locale-rules";
import type {
  ProjectKind,
  TagCount,
  TagMatch,
} from "@/server/core/domain/project-types";

type TagFilterProps = {
  locale: Locale;
  tags: TagCount[];
  selected: string[];
  match: TagMatch;
  kind: ProjectKind | null;
};

// the chosen option of a filter row
const ACTIVE = "font-bold underline decoration-accent underline-offset-4";

// every link of the filter is a plain url: ?tags=a,b&match=and&kind=project
// they are nofollow and have no prefetch: next would request every visible one on each visit
function exploreHref(
  locale: Locale,
  selected: string[],
  match: TagMatch,
  kind: ProjectKind | null,
) {
  const params = new URLSearchParams();
  if (selected.length > 0) params.set("tags", selected.join(","));
  if (match === "and") params.set("match", "and");
  if (kind !== null) params.set("kind", kind);

  const query = params.toString();
  return `${localePath(locale, "/explore")}${query ? `?${query}` : ""}`;
}

function TagFilter({ locale, tags, selected, match, kind }: TagFilterProps) {
  const t = translations[locale];
  const kinds = [
    { value: null, label: t.explore.allKinds },
    { value: "project", label: t.projects.title },
    { value: "side-quest", label: t.sideQuests.title },
  ] as const;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
        <span className="text-muted">{t.explore.kind}</span>
        {kinds.map(option => (
          <Link
            scroll={false}
            key={option.label}
            href={exploreHref(locale, selected, match, option.value)}
            rel="nofollow"
            prefetch={false}
            aria-current={kind === option.value ? "true" : undefined}
            className={`py-1.5 ${kind === option.value ? ACTIVE : ""}`}
          >
            {option.label}
          </Link>
        ))}
      </div>

      <ul className="flex flex-wrap gap-2.5 sm:gap-3">
        {tags.map(({ name, total }) => {
          const isSelected = selected.includes(name);
          // clicking a selected tag removes it, otherwise adds it
          const next = isSelected
            ? selected.filter(tag => tag !== name)
            : [...selected, name];
          // local tests guarantee an svg for every tag
          const tag = name as IconTag;

          return (
            <li key={name}>
              <Link
                scroll={false}
                href={exploreHref(locale, next, match, kind)}
                rel="nofollow"
                prefetch={false}
                aria-current={isSelected ? "true" : undefined}
                aria-label={`${LABELS[tag]} (${total})`}
                className={`relative flex size-10 items-center justify-center rounded-md border text-sm transition-colors sm:size-auto sm:justify-start sm:gap-2 sm:px-3 sm:py-1.5 ${
                  isSelected
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-line bg-surface hover:border-accent/60"
                }`}
              >
                {/* img instead of Image: no optimization needed */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/tags/${tag}.svg`}
                  alt=""
                  width={20}
                  height={20}
                  className="rounded"
                />
                {/* on small screens only the icon and a count badge, the name is on the line below */}
                <span className="hidden sm:inline">
                  {LABELS[tag]} ({total})
                </span>
                <span className="absolute -top-1.5 -right-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-line px-1 text-xs text-ink sm:hidden">
                  {total}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* the chips have no names on small screens, so the chosen ones are listed here */}
      {selected.length > 0 && (
        <p className="text-sm text-accent sm:hidden">
          {selected.map(name => LABELS[name as IconTag] ?? name).join(", ")}
        </p>
      )}

      {selected.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
          <span className="text-muted">{t.explore.match}</span>
          <Link
            scroll={false}
            href={exploreHref(locale, selected, "or", kind)}
            rel="nofollow"
            prefetch={false}
            aria-current={match === "or" ? "true" : undefined}
            className={`py-1.5 ${match === "or" ? ACTIVE : ""}`}
          >
            {t.explore.or}
          </Link>
          <Link
            scroll={false}
            href={exploreHref(locale, selected, "and", kind)}
            rel="nofollow"
            prefetch={false}
            aria-current={match === "and" ? "true" : undefined}
            className={`py-1.5 ${match === "and" ? ACTIVE : ""}`}
          >
            {t.explore.and}
          </Link>
          <Link
            scroll={false}
            href={localePath(locale, "/explore")}
            className="py-1.5 text-muted"
          >
            {t.explore.clear}
          </Link>
        </div>
      )}
    </div>
  );
}

export { TagFilter };
