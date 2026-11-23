import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { translations } from "@/i18n/translations";
import { projectRepository } from "@/server/container";
import { LOCALES, isLocale } from "@/server/core/domain/locale-rules";

type ProjectPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

// a slug that was not built here is a 404
export const dynamicParams = false;

// every slug in both locales is built ahead
function generateStaticParams() {
  const slugs = projectRepository.listSlugs("project");
  return LOCALES.flatMap(locale => slugs.map(slug => ({ locale, slug })));
}

async function getProject(params: ProjectPageProps["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return null;

  const project = projectRepository.findBySlug(slug, locale);
  // a slug of the other kind is not found here
  if (project === null || project.kind !== "project") return null;

  return { locale, project };
}

async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const found = await getProject(params);
  if (found === null) return {};

  return { title: found.project.name, description: found.project.short };
}

async function ProjectPage({ params }: ProjectPageProps) {
  const found = await getProject(params);
  if (found === null) notFound();

  return (
    <ProjectDetails
      project={found.project}
      labels={translations[found.locale].project}
    />
  );
}

export default ProjectPage;
export { generateMetadata, generateStaticParams };
