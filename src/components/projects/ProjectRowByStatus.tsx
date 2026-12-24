import { translations } from "@/i18n/translations";
import type { Locale } from "@/server/core/domain/locale-rules";
import type {
  Project,
  ProjectStatus,
} from "@/server/core/domain/project-types";
import { ProjectGrid } from "./ProjectGrid";

type ProjectRowByStatusProps = {
  projects: Project[];
  locale: Locale;
  // order of the groups, planned never reaches the site
  order?: ProjectStatus[];
};

const DEFAULT_ORDER: ProjectStatus[] = ["ongoing", "completed", "in_progress"];

// most recent first, a project without a date goes to the end
// the dates are iso strings (2026-11), so comparing the text sorts them
function byMostRecent(a: Project, b: Project) {
  if (a.completed === b.completed) return 0;
  if (a.completed === null) return 1;
  if (b.completed === null) return -1;
  return a.completed < b.completed ? 1 : -1;
}

function ProjectRowByStatus({
  projects,
  locale,
  order = DEFAULT_ORDER,
}: ProjectRowByStatusProps) {
  const labels = translations[locale].project.status;
  // only the first group on the page is above the fold
  const firstStatus = order.find(status =>
    projects.some(project => project.status === status),
  );

  return (
    <div className="space-y-12">
      {order.map(status => {
        const group = projects.filter(project => project.status === status);
        if (status === "completed") group.sort(byMostRecent);
        // skip statuses without projects, no empty heading
        if (group.length === 0) return null;

        return (
          <section key={status} className="space-y-6">
            <h2 className="h2">{labels[status]}</h2>
            <ProjectGrid
              projects={group}
              locale={locale}
              eagerCount={status === firstStatus ? 2 : 0}
            />
          </section>
        );
      })}
    </div>
  );
}

export { ProjectRowByStatus };
