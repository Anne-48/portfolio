import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CreditList } from "@/components/credits/CreditList";
import { pageAlternates } from "@/i18n/seo";
import { translations } from "@/i18n/translations";
import { isLocale } from "@/server/core/domain/locale-rules";

type CreditsPageProps = {
  params: Promise<{ locale: string }>;
};

const MIT_TERMS = `Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

const ISC_TERMS = `Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.`;

// libraries whose license asks to keep the notice
const NOTICES = [
  {
    name: "Devicon",
    url: "https://github.com/devicons/devicon",
    license: "MIT",
    copyright: "Copyright (c) 2015 konpa",
    terms: MIT_TERMS,
  },
  {
    name: "Ionicons",
    url: "https://github.com/ionic-team/ionicons",
    license: "MIT",
    copyright: "Copyright (c) 2015-present Ionic (http://ionic.io/)",
    terms: MIT_TERMS,
  },
  {
    name: "Lucide",
    url: "https://lucide.dev",
    license: "ISC",
    copyright: "Copyright (c) 2026 Lucide Icons and Contributors",
    terms: ISC_TERMS,
  },
];

async function generateMetadata({
  params,
}: CreditsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return {
    title: translations[locale].credits.title,
    alternates: pageAlternates(locale, "/credits"),
  };
}

async function CreditsPage({ params }: CreditsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = translations[locale].credits;

  return (
    <>
      <header className="space-y-3">
        <h1 className="h1">{t.title}</h1>
        <p className="max-w-2xl text-ink/80">{t.intro}</p>
      </header>

      <CreditList locale={locale} />

      <section className="space-y-4">
        <h2 className="h2">{t.libraries}</h2>
        {NOTICES.map(notice => (
          <details
            key={notice.name}
            className="rounded-md border border-line bg-surface p-4"
          >
            <summary className="cursor-pointer">
              {notice.name} ({notice.license})
            </summary>
            <p className="mt-3 text-sm">
              <a
                href={notice.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                {notice.url}
              </a>
            </p>
            <pre className="mt-3 text-xs whitespace-pre-wrap text-muted">
              {notice.copyright}
              {"\n\n"}
              {notice.terms}
            </pre>
          </details>
        ))}
      </section>
    </>
  );
}

export default CreditsPage;
export { generateMetadata };
