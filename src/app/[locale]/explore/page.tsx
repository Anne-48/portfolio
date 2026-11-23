import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { TagFilter } from "@/components/tags/TagFilter";
import { pageAlternates } from "@/i18n/seo";
import { translations } from "@/i18n/translations";
import { exploreProjects, projectRepository } from "@/server/container";
import { isLocale, type Locale } from "@/server/core/domain/locale-rules";

type SearchParams = Promise<{
  tags?: string | string[];
  match?: string | string[];
  kind?: string | string[];
}>;

type ExplorePageProps = {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
};

// repeated params (?tags=a&tags=b) arrive as an array, the first one wins
function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

// the url params are only known at request time, so this part is read inside Suspense
async function ExploreResults({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: SearchParams;
}) {
  const query = await searchParams;
  const { projects, selected, match, kind } = exploreProjects(
    {
      tags: first(query.tags),
      match: first(query.match),
      kind: first(query.kind),
    },
    locale,
  );

  return (
    <div className="space-y-8">
      <TagFilter
        locale={locale}
        tags={projectRepository.listTags()}
        selected={selected}
        match={match}
        kind={kind}
      />
      {projects.length > 0 ? (
        <ProjectGrid projects={projects} locale={locale} />
      ) : (
        <p className="text-muted">{translations[locale].explore.empty}</p>
      )}
    </div>
  );
}

async function generateMetadata({
  params,
}: Pick<ExplorePageProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return {
    title: translations[locale].explore.title,
    alternates: pageAlternates(locale, "/explore"),
  };
}

async function ExplorePage({ params, searchParams }: ExplorePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = translations[locale].explore;

  return (
    <>
      <header className="space-y-3">
        <h1 className="h1">{t.title}</h1>
        <p className="max-w-2xl text-ink/80">{t.subtitle}</p>
      </header>
      <Suspense>
        <ExploreResults locale={locale} searchParams={searchParams} />
      </Suspense>
    </>
  );
}

export default ExplorePage;
export { generateMetadata };
