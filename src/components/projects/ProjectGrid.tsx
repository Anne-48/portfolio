import type { Locale } from "@/server/core/domain/locale-rules";
import type { Project } from "@/server/core/domain/project-types";
import { ProjectCard } from "./ProjectCard";

type ProjectGridProps = {
  projects: Project[];
  locale: Locale;
  // how many cards from the start load eagerly; 2 fill the first row
  eagerCount?: number;
};

function ProjectGrid({ projects, locale, eagerCount = 0 }: ProjectGridProps) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {projects.map((project, index) => (
        <li key={project.slug}>
          <ProjectCard
            project={project}
            locale={locale}
            eager={index < eagerCount}
          />
        </li>
      ))}
    </ul>
  );
}

export { ProjectGrid };
