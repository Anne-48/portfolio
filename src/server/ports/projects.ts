import type {
  Project,
  ProjectKind,
  TagCount,
  TagMatch,
} from "@/server/core/domain/project-types";
import type { Locale } from "@/server/core/domain/locale-rules";

// where the site reads its projects from
interface ProjectRepository {
  findByKind(kind: ProjectKind, locale: Locale): Project[];
  findAll(locale: Locale): Project[];
  findBySlug(slug: string, locale: Locale): Project | null;
  findByTags(tags: string[], match: TagMatch, locale: Locale): Project[];
  listSlugs(kind: ProjectKind): string[];
  listTags(): TagCount[];
  exists(slug: string): boolean;
}

export type { ProjectRepository };
