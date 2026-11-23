import { LABELS, type IconTag } from "./tags";

type TagListProps = {
  tags: string[];
};

function TagList({ tags }: TagListProps) {
  // local tests guarantee an svg for every tag
  const icons = tags as IconTag[];

  return (
    <ul className="flex flex-wrap gap-2">
      {icons.map(tag => (
        <li key={tag}>
          {/* img instead of Image: no optimization needed */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/tags/${tag}.svg`}
            alt={LABELS[tag]}
            title={LABELS[tag]}
            width={24}
            height={24}
            className="rounded-md"
          />
        </li>
      ))}
    </ul>
  );
}

export { TagList };
