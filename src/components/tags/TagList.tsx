import { TrackedLink } from "@/components/analytics/TrackedLink";
import { localePath } from "@/i18n/paths";
import type { Locale } from "@/server/core/domain/locale-rules";
import { LABELS, type IconTag } from "./tags";

type TagListProps = {
  tags: string[];
  locale: Locale;
};

function TagList({ tags, locale }: TagListProps) {
  // local tests guarantee an svg for every tag
  const icons = tags as IconTag[];

  return (
    <ul className="flex flex-wrap gap-2">
      {icons.map((tag, index) => (
        <li key={tag}>
          {/* z-10 keeps the tag above the stretched link of a card, so it is clickable on its own */}
          <TrackedLink
            href={`${localePath(locale, "/explore")}?tags=${tag}`}
            event={{ type: "tag", tag, origin: "project_card" }}
            aria-label={LABELS[tag]}
            className="group relative z-10 block rounded-md"
          >
            {/* img instead of Image: no optimization needed */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/tags/${tag}.svg`}
              alt=""
              width={24}
              height={24}
              className="rounded-md transition-opacity group-hover:opacity-80"
            />
            {/* the name opens on hover or focus, the first half grows to the right and the rest to the left so it never leaves the card */}
            <span
              role="tooltip"
              className={`pointer-events-none absolute bottom-full z-20 mb-2 whitespace-nowrap rounded-md border border-line bg-canvas px-2 py-1 text-xs text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${
                index < icons.length / 2 ? "left-0" : "right-0"
              }`}
            >
              {LABELS[tag]}
            </span>
          </TrackedLink>
        </li>
      ))}
    </ul>
  );
}

export { TagList };
