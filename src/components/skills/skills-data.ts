import type { IconTag } from "@/components/tags/tags";

type SkillGroup = "languages" | "frameworks" | "database" | "infra" | "tools";

// tags shown on the home, every name must exist in tags.ts
const SKILLS: { group: SkillGroup; tags: IconTag[] }[] = [
  {
    group: "languages",
    tags: ["typescript", "javascript", "php"],
  },
  {
    group: "frameworks",
    tags: ["nodejsicon", "expressjs", "nextjs", "laravel", "react"],
  },
  {
    group: "database",
    tags: ["mariadb", "postgresql", "sqlite", "mongodb", "dynamodb"],
  },
  {
    group: "infra",
    tags: ["ubuntu", "dockercompose", "podman", "githubactions", "cloudflare"],
  },
  {
    group: "tools",
    tags: ["vite", "git", "github", "vscode", "pnpm", "postman"],
  },
];

export { SKILLS };
