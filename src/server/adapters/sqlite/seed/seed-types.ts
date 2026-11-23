import type {
  ProjectKind,
  ProjectLinks,
  ProjectStatus,
  StackLayer,
} from "@/server/core/domain/project-types";
import type { Locale } from "@/server/core/domain/locale-rules";

// one value for each locale
type Localized<T> = Record<Locale, T>;

// shape of a stack item in the source
type SeedStackItem = {
  layer: StackLayer;
  name: string;
  language: string | null;
  comment: Localized<string | null> | null;
};

// shape of each project, slug and sortOrder come from the sort key
type SeedProject = {
  slug: string;
  kind: ProjectKind;
  name: Localized<string>;
  short: Localized<string>;
  description: Localized<string>;
  status: ProjectStatus;
  completed: string | null;
  links: ProjectLinks;
  image: {
    src: string | null;
    alt: Localized<string> | null;
  };
  highlights: Localized<string[]>;
  stack: SeedStackItem[];
  tags: string[];
  sortOrder: number;
};

export type { Localized, SeedProject, SeedStackItem };
