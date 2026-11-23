/* eslint-disable @next/next/no-html-link-for-pages -- this page has no router, a plain link does a full load */
import "@fontsource/ubuntu-mono/latin-400.css";
import "@fontsource/ubuntu-mono/latin-700.css";
import "./globals.css";
import type { Metadata } from "next";

// no locale is known here, so the title is the same in both languages
export const metadata: Metadata = { title: "404" };

// no locale is known here, so the text is in both languages
function GlobalNotFound() {
  return (
    <html lang="pt">
      <body>
        <main className="mx-auto max-w-3xl space-y-6 px-5 py-16 sm:px-10">
          <h1 className="h1">404</h1>
          <p>Página não encontrada. / Page not found.</p>
          <p>
            <a href="/pt" className="link">
              Início
            </a>{" "}
            ·{" "}
            <a href="/en" className="link">
              Home
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}

export default GlobalNotFound;
