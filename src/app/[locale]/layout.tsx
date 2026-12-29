import "@fontsource/ubuntu-mono/latin-400.css";
import "@fontsource/ubuntu-mono/latin-700.css";
import "../globals.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Footer } from "@/components/global/footer/Footer";
import { Header } from "@/components/global/header/Header";
import { RealUserMonitoring } from "@/components/global/RealUserMonitoring";
import { ScrollToTop } from "@/components/global/ScrollToTop";
import { translations } from "@/i18n/translations";
import { SITE_URL } from "@/i18n/seo";
import { LOCALES, isLocale } from "@/server/core/domain/locale-rules";

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

// a locale that was not built here is a 404
export const dynamicParams = false;

// tells next which locales exist, so both are built ahead
function generateStaticParams() {
  return LOCALES.map(locale => ({ locale }));
}

// pages only set their own title, this adds the site name after it
async function generateMetadata({
  params,
}: Pick<LayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const { name, description } = translations[locale].meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: name, template: `%s | ${name}` },
    description,
    openGraph: {
      type: "website",
      siteName: name,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

async function RootLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale}>
      <body className="px-3 sm:px-6">
        <RealUserMonitoring />
        {/* counts the visits (umami) without cookies; the tunnel of the site hands these addresses to it */}
        <Script
          src="/visits.js"
          data-website-id="d687cb94-f1dc-4af3-86f3-5260e43a810a"
          data-domains="anne48.dev"
        />
        <ScrollToTop />
        <div className="card-lines mx-auto my-4 max-w-3xl rounded-xl border border-white/8 bg-panel px-5 pt-4 pb-6 sm:my-6 sm:px-10 sm:pt-5 sm:pb-10">
          <Header locale={locale} />
          <main className="mt-12 space-y-8">{children}</main>
          <Footer locale={locale} />
        </div>
      </body>
    </html>
  );
}

export default RootLayout;
export { generateMetadata, generateStaticParams };
