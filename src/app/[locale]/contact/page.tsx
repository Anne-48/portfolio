import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact/ContactForm";
import { pageAlternates } from "@/i18n/seo";
import { translations } from "@/i18n/translations";
import { isLocale } from "@/server/core/domain/locale-rules";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return {
    title: translations[locale].contact.title,
    alternates: pageAlternates(locale, "/contact"),
  };
}

async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = translations[locale].contact;

  return (
    <>
      <header className="space-y-3">
        <h1 className="h1">{t.title}</h1>
        <p className="max-w-2xl text-ink/80">{t.subtitle}</p>
      </header>
      <ContactForm labels={t} />
    </>
  );
}

export default ContactPage;
export { generateMetadata };
