import type { MetadataRoute } from "next";
import { SITE_URL } from "@/i18n/seo";
import { projectRepository } from "@/server/container";
import { STATIC_PAGES } from "@/server/core/domain/analytics-rules";
import { LOCALES } from "@/server/core/domain/locale-rules";

function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    // the home is "/" in STATIC_PAGES, here it is just the locale url
    ...STATIC_PAGES.map(page => (page === "/" ? "" : page)),
    ...projectRepository.listSlugs("project").map(slug => `/projects/${slug}`),
    ...projectRepository
      .listSlugs("side-quest")
      .map(slug => `/side-quests/${slug}`),
  ];

  return LOCALES.flatMap(locale =>
    pages.map(path => ({ url: `${SITE_URL}/${locale}${path}` })),
  );
}

export default sitemap;
