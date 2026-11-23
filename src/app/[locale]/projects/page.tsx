import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectRowByStatus } from "@/components/projects/ProjectRowByStatus";
import { pageAlternates } from "@/i18n/seo";
import { translations } from "@/i18n/translations";
import { projectRepository } from "@/server/container";
import { isLocale } from "@/server/core/domain/locale-rules";

type ProjectsPageProps = {
  params: Promise<{ locale: string }>;
};

async function generateMetadata({
  params,
}: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return {
    title: translations[locale].projects.title,
    alternates: pageAlternates(locale, "/projects"),
  };
}

async function ProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = translations[locale].projects;
  const projects = projectRepository.findByKind("project", locale);

  return (
    <>
      <header className="space-y-3">
        <h1 className="h1">{t.title}</h1>
        <p className="max-w-2xl text-ink/80">{t.subtitle}</p>
      </header>
      <ProjectRowByStatus
        projects={projects}
        locale={locale}
        order={["completed", "ongoing", "in_progress"]}
      />
    </>
  );
}

export default ProjectsPage;
export { generateMetadata };
