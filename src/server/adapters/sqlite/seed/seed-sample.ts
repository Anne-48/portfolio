import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { seedDatabase } from "./seeder";
import type { SeedProject } from "./seed-types";

// sample data for the pull request build
const text = { pt: "Exemplo", en: "Sample" };

const sample: SeedProject = {
  slug: "sample-project",
  kind: "project",
  name: text,
  short: text,
  description: text,
  status: "completed",
  completed: "2026-01-01",
  links: { live: "https://example.com", openLink: null },
  image: { src: "https://assets.anne48.dev/sample.png", alt: text },
  highlights: { pt: ["Exemplo"], en: ["Sample"] },
  stack: [
    {
      layer: "frontend",
      name: "Next.js",
      language: "TypeScript",
      comment: text,
    },
  ],
  tags: ["nextjs"],
  sortOrder: 1,
};

// fails if data/ exists
mkdirSync("data");
const db = new DatabaseSync("data/portfolio.db");
seedDatabase(db, [
  sample,
  { ...sample, slug: "sample-side-quest", kind: "side-quest", sortOrder: 2 },
]);
db.close();
