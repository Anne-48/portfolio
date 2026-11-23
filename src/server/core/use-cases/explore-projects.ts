import type { ProjectRepository } from "@/server/ports/projects";
import type { Locale } from "@/server/core/domain/locale-rules";
import type {
  Project,
  ProjectKind,
  TagMatch,
} from "@/server/core/domain/project-types";

type ExploreResult = {
  projects: Project[];
  // only the tags that exist, without repeats
  selected: string[];
  match: TagMatch;
  // null shows both kinds
  kind: ProjectKind | null;
};

// receives the raw url params: ?tags=a,b&match=or|and&kind=project|side-quest
function makeExploreProjects(projects: ProjectRepository) {
  return (
    params: { tags?: string; match?: string; kind?: string },
    locale: Locale,
  ): ExploreResult => {
    // anything other than "and" falls back to "or"
    const match: TagMatch = params.match === "and" ? "and" : "or";

    // anything other than a known kind shows both
    const kind =
      params.kind === "project" || params.kind === "side-quest"
        ? params.kind
        : null;

    const known = new Set(projects.listTags().map(tag => tag.name));
    const selected = [
      ...new Set((params.tags ?? "").split(",").map(tag => tag.trim())),
    ].filter(tag => known.has(tag));

    // no valid tag shows everything
    const found =
      selected.length === 0
        ? projects.findAll(locale)
        : projects.findByTags(selected, match, locale);

    return {
      projects:
        kind === null ? found : found.filter(project => project.kind === kind),
      selected,
      match,
      kind,
    };
  };
}

type ExploreProjects = ReturnType<typeof makeExploreProjects>;

export { makeExploreProjects };
export type { ExploreResult, ExploreProjects };
