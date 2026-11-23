import type { MetadataRoute } from "next";
import { SITE_URL } from "@/i18n/seo";
import { projectRepository } from "@/server/container";
import { STATIC_PAGES } from "@/server/core/domain/analytics-rules";
import { localePath } from "@/i18n/paths";
import { DEFAULT_LOCALE, LOCALES } from "@/server/core/domain/locale-rules";

function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    // the home is "/" in STATIC_PAGES, here it is just the locale url
    ...STATIC_PAGES.map(page => (page === "/" ? "" : page)),
    ...projectRepository.listSlugs("project").map(slug => `/projects/${slug}`),
    ...projectRepository
      .listSlugs("side-quest")
      .map(slug => `/side-quests/${slug}`),
  ];

  // one entry per page and locale, each one pointing to all of its versions
  return pages.flatMap(path => {
    const languages = {
      ...Object.fromEntries(
        LOCALES.map(locale => [
          locale,
          `${SITE_URL}${localePath(locale, path)}`,
        ]),
      ),
      "x-default": `${SITE_URL}${localePath(DEFAULT_LOCALE, path)}`,
    };

    return LOCALES.map(locale => ({
      url: `${SITE_URL}${localePath(locale, path)}`,
      alternates: { languages },
    }));
  });
}

export default sitemap;
