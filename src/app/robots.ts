import type { MetadataRoute } from "next";
import { localePath } from "@/i18n/paths";
import { SITE_URL } from "@/i18n/seo";
import { LOCALES } from "@/server/core/domain/locale-rules";

function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // every filter combination is a new url, so crawlers only get the plain page
      disallow: LOCALES.map(locale => `${localePath(locale, "/explore")}?`),
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

export default robots;
