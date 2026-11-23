import "server-only";
import type Database from "better-sqlite3";
import type { ProjectRepository } from "@/server/ports/projects";
import type {
  Project,
  ProjectKind,
  ProjectStatus,
  StackItem,
  TagCount,
  TagMatch,
} from "@/server/core/domain/project-types";
import type { Locale } from "@/server/core/domain/locale-rules";

// raw shape coming from sqlite, before parsing
type ProjectRow = {
  slug: string;
  kind: ProjectKind;
  status: ProjectStatus;
  completed: string | null;
  liveUrl: string | null;
  openLink: string | null;
  imageSrc: string | null;
  name: string;
  short: string;
  description: string;
  imageAlt: string | null;
  highlights: string;
  stack: string;
  tags: string;
};

// columns and joins shared by every project query
// columns and joins shared by every project query
const BASE = `
  SELECT
    p.slug,
    p.kind,
    p.status,
    p.completed,
    p.live_url  AS liveUrl,
    p.open_link AS openLink,
    p.image_src AS imageSrc,

    t.name,
    t.short,
    t.description,
    t.image_alt AS imageAlt,

    -- highlights in the same locale, in json order
    (
      SELECT json_group_array(h.text ORDER BY h.position)
      FROM project_highlights AS h
      WHERE h.project_slug = p.slug
        AND h.locale = @locale
    ) AS highlights,

    (
      SELECT json_group_array(
        json_object(
          'layer', s.layer,
          'name', s.name,
          'language', s.language,
          'comment', st.comment
        )
        ORDER BY CASE s.layer
          WHEN 'frontend' THEN 1
          WHEN 'backend'  THEN 2
          WHEN 'database' THEN 3
          ELSE 4
        END
      )
      FROM project_stack AS s
      -- left join: a stack item may have no comment
      LEFT JOIN project_stack_translations AS st
        ON st.project_slug = s.project_slug
       AND st.layer = s.layer
       AND st.name = s.name
       AND st.locale = @locale
      WHERE s.project_slug = p.slug
    ) AS stack,

    -- tags in the order of the item
    (
      SELECT json_group_array(tg.name ORDER BY ptg.position)
      FROM project_tags AS ptg
      JOIN tags AS tg ON tg.id = ptg.tag_id
      WHERE ptg.project_slug = p.slug
    ) AS tags

  FROM projects AS p
  JOIN project_translations AS t
    ON t.project_slug = p.slug AND t.locale = @locale
`;

// mapper
function toProject(row: ProjectRow): Project {
  return {
    slug: row.slug,
    kind: row.kind,
    name: row.name,
    short: row.short,
    description: row.description,
    status: row.status,
    completed: row.completed,
    links: { live: row.liveUrl, openLink: row.openLink },
    image: { src: row.imageSrc, alt: row.imageAlt },
    highlights: JSON.parse(row.highlights) as string[],
    stack: JSON.parse(row.stack) as StackItem[],
    tags: JSON.parse(row.tags) as string[],
  };
}

class SqliteProjectRepository implements ProjectRepository {
  private readonly selectByKind;
  private readonly selectAll;
  private readonly selectBySlug;
  private readonly selectByTags;
  private readonly selectSlugs;
  private readonly selectTags;
  private readonly selectExists;

  // receives the db, so tests can use an in-memory one
  constructor(db: Database.Database) {
    this.selectByKind = db.prepare(`
      ${BASE}
      WHERE p.kind = @kind
      ORDER BY p.sort_order
    `);

    this.selectAll = db.prepare(`
      ${BASE}
      ORDER BY p.sort_order
    `);

    this.selectBySlug = db.prepare(`
      ${BASE}
      WHERE p.slug = @slug
    `);

    // @tags is a json array, @needed is how many of them the project must have
    // or: 1, and: all of them
    this.selectByTags = db.prepare(`
      ${BASE}
      WHERE p.slug IN (
        SELECT ptg.project_slug
        FROM project_tags AS ptg
        JOIN tags AS tg ON tg.id = ptg.tag_id
        WHERE tg.name IN (SELECT j.value FROM json_each(@tags) AS j)
        GROUP BY ptg.project_slug
        HAVING COUNT(DISTINCT tg.name) >= @needed
      )
      ORDER BY p.sort_order
    `);

    this.selectSlugs = db.prepare(`
      SELECT p.slug
      FROM projects AS p
      WHERE p.kind = ?
      ORDER BY p.sort_order
    `);

    // tags with the number of projects, for the explore panel
    this.selectTags = db.prepare(`
      SELECT tg.name, COUNT(*) AS total
      FROM tags AS tg
      JOIN project_tags AS ptg ON ptg.tag_id = tg.id
      GROUP BY tg.id
      ORDER BY total DESC, tg.name
    `);

    this.selectExists = db.prepare(`
      SELECT 1 FROM projects AS p WHERE p.slug = ?
    `);
  }

  findByKind(kind: ProjectKind, locale: Locale): Project[] {
    const rows = this.selectByKind.all({ kind, locale }) as ProjectRow[];
    return rows.map(toProject);
  }

  findAll(locale: Locale): Project[] {
    const rows = this.selectAll.all({ locale }) as ProjectRow[];
    return rows.map(toProject);
  }

  findBySlug(slug: string, locale: Locale): Project | null {
    const row = this.selectBySlug.get({ slug, locale }) as
      | ProjectRow
      | undefined;
    return row ? toProject(row) : null;
  }

  findByTags(tags: string[], match: TagMatch, locale: Locale): Project[] {
    const unique = [...new Set(tags)];
    if (unique.length === 0) return [];

    const rows = this.selectByTags.all({
      tags: JSON.stringify(unique),
      needed: match === "and" ? unique.length : 1,
      locale,
    }) as ProjectRow[];
    return rows.map(toProject);
  }

  listSlugs(kind: ProjectKind): string[] {
    const rows = this.selectSlugs.all(kind) as { slug: string }[];
    return rows.map(row => row.slug);
  }

  listTags(): TagCount[] {
    return this.selectTags.all() as TagCount[];
  }

  exists(slug: string): boolean {
    return this.selectExists.get(slug) !== undefined;
  }
}

export { SqliteProjectRepository };
