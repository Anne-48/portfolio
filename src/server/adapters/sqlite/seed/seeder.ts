import type { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { LOCALES } from "@/server/core/domain/locale-rules";
import type { SeedProject } from "./seed-types";

const SCHEMA = readFileSync(
  "src/server/adapters/sqlite/seed/schema.sql",
  "utf8",
);

// creates the tables and writes the projects into a new db, inserts in one transaction
// returns how many projects were written
function seedDatabase(db: DatabaseSync, projects: SeedProject[]): number {
  db.exec("PRAGMA foreign_keys = ON");
  // the tables must exist before the prepares below
  db.exec(SCHEMA);

  const insertProject = db.prepare(`
    INSERT INTO projects (
      slug, kind, status, completed, live_url, open_link, image_src, sort_order
    ) VALUES (
      @slug, @kind, @status, @completed, @liveUrl, @openLink, @imageSrc, @sortOrder
    )
  `);

  const insertTranslation = db.prepare(`
    INSERT INTO project_translations (
      project_slug, locale, name, short, description, image_alt
    ) VALUES (?, ?, ?, ?, ?, ?)
  `);

  const insertHighlight = db.prepare(`
    INSERT INTO project_highlights (project_slug, locale, position, text)
    VALUES (?, ?, ?, ?)
  `);

  const insertStack = db.prepare(`
    INSERT INTO project_stack (project_slug, layer, name, language)
    VALUES (?, ?, ?, ?)
  `);

  const insertStackTranslation = db.prepare(`
    INSERT INTO project_stack_translations (
      project_slug, layer, name, locale, comment
    ) VALUES (?, ?, ?, ?, ?)
  `);

  // returns the tag id, creating it or reusing the existing one
  const upsertTag = db.prepare(`
    INSERT INTO tags (name) VALUES (?)
    ON CONFLICT (name) DO UPDATE SET name = excluded.name
    RETURNING id
  `);

  const linkTag = db.prepare(`
    INSERT INTO project_tags (project_slug, tag_id, position) VALUES (?, ?, ?)
  `);

  // node:sqlite has no transaction helper, so it is begin, commit or rollback
  db.exec("BEGIN");
  try {
    for (const project of projects) {
      insertProject.run({
        slug: project.slug,
        kind: project.kind,
        status: project.status,
        completed: project.completed,
        liveUrl: project.links.live,
        openLink: project.links.openLink,
        imageSrc: project.image.src,
        sortOrder: project.sortOrder,
      });

      for (const locale of LOCALES) {
        insertTranslation.run(
          project.slug,
          locale,
          project.name[locale],
          project.short[locale],
          project.description[locale],
          // alt is null when the project has no image
          project.image.alt?.[locale] ?? null,
        );

        // position = index in the json array
        project.highlights[locale].forEach((text, position) => {
          insertHighlight.run(project.slug, locale, position, text);
        });
      }

      for (const stackItem of project.stack) {
        insertStack.run(
          project.slug,
          stackItem.layer,
          stackItem.name,
          stackItem.language,
        );

        // items without a comment have no translation rows
        if (stackItem.comment) {
          for (const locale of LOCALES) {
            insertStackTranslation.run(
              project.slug,
              stackItem.layer,
              stackItem.name,
              locale,
              stackItem.comment[locale],
            );
          }
        }
      }

      // position = index in the tags array, so the page keeps the order of the item
      for (const [position, tag] of project.tags.entries()) {
        const { id } = upsertTag.get(tag) as { id: number };
        linkTag.run(project.slug, id, position);
      }
    }
    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }

  return projects.length;
}

export { seedDatabase };
