import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectRowByStatus } from "@/components/projects/ProjectRowByStatus";
import { pageAlternates } from "@/i18n/seo";
import { translations } from "@/i18n/translations";
import { projectRepository } from "@/server/container";
import { isLocale } from "@/server/core/domain/locale-rules";

type SideQuestsPageProps = {
  params: Promise<{ locale: string }>;
};

async function generateMetadata({
  params,
}: SideQuestsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return {
    title: translations[locale].sideQuests.title,
    alternates: pageAlternates(locale, "/side-quests"),
  };
}

async function SideQuestsPage({ params }: SideQuestsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = translations[locale].sideQuests;
  const projects = projectRepository.findByKind("side-quest", locale);

  return (
    <>
      <header className="space-y-3">
        <h1 className="h1">{t.title}</h1>
        <p className="max-w-2xl text-ink/80">{t.subtitle}</p>
      </header>
      <ProjectRowByStatus projects={projects} locale={locale} />
    </>
  );
}

export default SideQuestsPage;
export { generateMetadata };
