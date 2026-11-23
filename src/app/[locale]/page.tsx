import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GITHUB, LINKEDIN } from "@/components/global/links";
import { HighlightList } from "@/components/projects/HighlightList";
import { Skills } from "@/components/skills/Skills";
import { JsonLd } from "@/components/seo/JsonLd";
import { localePath } from "@/i18n/paths";
import { SITE_URL, pageAlternates } from "@/i18n/seo";
import { translations } from "@/i18n/translations";
import { projectRepository } from "@/server/container";
import { isLocale } from "@/server/core/domain/locale-rules";
import type { Project } from "@/server/core/domain/project-types";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

// slugs of the projects shown in the highlights, in this order
const HIGHLIGHTS = ["d48", "nativas"];

// line that divides each section from the one before it
const DIVIDER = "border-t border-white/15 pt-8";

// who the site is about, for search engines
const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anne Szczypior Pinheiro Lima",
  alternateName: "Anne48",
  url: SITE_URL,
  jobTitle: "Backend Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Curitiba",
    addressRegion: "PR",
    addressCountry: "BR",
  },
  sameAs: [GITHUB, LINKEDIN],
  knowsAbout: [
    "Software architecture",
    "Databases",
    "Security",
    "TypeScript",
    "DevOps",
    "PHP",
    "Laravel",
    "PostgreSQL",
    "MariaDB",
    "Redis",
    "Docker",
  ],
};

async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return { alternates: pageAlternates(locale, "") };
}

async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = translations[locale].home;
  // a slug that does not exist is skipped
  const highlights = HIGHLIGHTS.map(slug =>
    projectRepository.findBySlug(slug, locale),
  ).filter((project): project is Project => project !== null);

  return (
    <>
      <JsonLd data={PERSON} />
      <header className="space-y-6">
        <div className="space-y-1">
          <h1 className="h1 sm:text-4xl">{t.title}</h1>
        </div>
        <p className="max-w-2xl">{t.subtitle}</p>
        <p className="text-sm text-muted">
          {t.also}
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="link ml-3 text-ink"
          >
            github
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="link ml-3 text-ink"
          >
            linkedin
          </a>
        </p>
      </header>
      <div className={DIVIDER}>
        <Skills locale={locale} />
      </div>
      {highlights.length > 0 && (
        <section className={`space-y-6 ${DIVIDER}`}>
          <h2 className="h2">{t.highlights}</h2>
          <HighlightList projects={highlights} locale={locale} />
        </section>
      )}
      <div className="-mb-12 flex justify-end">
        <Link href={localePath(locale, "/contact")} className="btn">
          {t.cta}
        </Link>
      </div>
    </>
  );
}

export default HomePage;
export { generateMetadata };
