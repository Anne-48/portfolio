import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageAlternates } from "@/i18n/seo";
import { translations } from "@/i18n/translations";
import { isLocale } from "@/server/core/domain/locale-rules";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return {
    title: translations[locale].about.title,
    alternates: pageAlternates(locale, "/about"),
  };
}

async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = translations[locale].about;

  return (
    <section className="mx-auto max-w-xl space-y-6">
      <h1 className="h1">{t.title}</h1>
      <div className="space-y-6">
        {t.paragraphs.map(text => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  );
}

export default AboutPage;
export { generateMetadata };
