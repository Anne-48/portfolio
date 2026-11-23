type ProjectKind = "project" | "side-quest";

type ProjectStatus = "completed" | "in_progress" | "planned" | "ongoing";

type ProjectLinks = {
  live: string | null;
  openLink: string | null;
};

type StackLayer = "frontend" | "backend" | "database" | "infra";

type StackItem = {
  layer: StackLayer;
  name: string;
  language: string | null;
  comment: string | null;
};

type Project = {
  slug: string;
  kind: ProjectKind;
  name: string;
  short: string;
  description: string;
  status: ProjectStatus;
  completed: string | null;
  links: ProjectLinks;
  image: {
    src: string | null;
    alt: string | null;
  };
  highlights: string[];
  stack: StackItem[];
  tags: string[];
};

type TagCount = {
  name: string;
  total: number;
};

// tag-types in here because it's too small for its own file
type TagMatch = "and" | "or";

export type {
  Project,
  ProjectKind,
  ProjectStatus,
  ProjectLinks,
  StackLayer,
  StackItem,
  TagCount,
  TagMatch,
};
