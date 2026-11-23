import type { Locale } from "@/server/core/domain/locale-rules";
import type { Project } from "@/server/core/domain/project-types";
import { ProjectCard } from "./ProjectCard";

type ProjectGridProps = {
  projects: Project[];
  locale: Locale;
};

function ProjectGrid({ projects, locale }: ProjectGridProps) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {projects.map(project => (
        <li key={project.slug}>
          <ProjectCard project={project} locale={locale} />
        </li>
      ))}
    </ul>
  );
}

export { ProjectGrid };
