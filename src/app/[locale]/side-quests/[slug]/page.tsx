import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { pageAlternates } from "@/i18n/seo";
import { translations } from "@/i18n/translations";
import { projectRepository } from "@/server/container";
import { LOCALES, isLocale } from "@/server/core/domain/locale-rules";

type SideQuestPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

// a slug that was not built here is a 404
export const dynamicParams = false;

// every slug in both locales is built ahead
function generateStaticParams() {
  const slugs = projectRepository.listSlugs("side-quest");
  return LOCALES.flatMap(locale => slugs.map(slug => ({ locale, slug })));
}

async function getProject(params: SideQuestPageProps["params"]) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return null;

  const project = projectRepository.findBySlug(slug, locale);
  // a slug of the other kind is not found here
  if (project === null || project.kind !== "side-quest") return null;

  return { locale, project };
}

async function generateMetadata({
  params,
}: SideQuestPageProps): Promise<Metadata> {
  const found = await getProject(params);
  if (found === null) return {};

  const { locale, project } = found;
  return {
    title: project.name,
    description: project.short,
    alternates: pageAlternates(locale, `/side-quests/${project.slug}`),
  };
}

async function SideQuestPage({ params }: SideQuestPageProps) {
  const found = await getProject(params);
  if (found === null) notFound();

  return (
    <ProjectDetails
      project={found.project}
      labels={translations[found.locale].project}
      locale={found.locale}
    />
  );
}

export default SideQuestPage;
export { generateMetadata, generateStaticParams };
