import "server-only";
import type { Pool } from "mysql2/promise";
import type { AnalyticsTracker } from "@/server/ports/analytics";
import type { Locale } from "@/server/core/domain/locale-rules";
import type {
  LinkTarget,
  ProjectLink,
  TagOrigin,
} from "@/server/core/domain/analytics-rules";

// mariadb DATETIME format, in utc: 2026-11-05 17:00:00
function toDatetime(date: Date): string {
  return date.toISOString().slice(0, 19).replace("T", " ");
}

class MariadbAnalyticsTracker implements AnalyticsTracker {
  // receives the pool as a function, so it is only created on the first event
  constructor(private readonly getPool: () => Pool) {}

  async recordPageView(
    page: string,
    locale: Locale,
    hour: Date,
  ): Promise<void> {
    await this.getPool().execute(
      `INSERT INTO page_views (page, locale, hour, count)
       VALUES (?, ?, ?, 1)
       ON DUPLICATE KEY UPDATE count = count + 1`,
      [page, locale, toDatetime(hour)],
    );
  }

  async recordLinkClick(target: LinkTarget, hour: Date): Promise<void> {
    await this.getPool().execute(
      `INSERT INTO link_clicks (target, hour, count)
       VALUES (?, ?, 1)
       ON DUPLICATE KEY UPDATE count = count + 1`,
      [target, toDatetime(hour)],
    );
  }

  async recordProjectClick(
    slug: string,
    link: ProjectLink,
    hour: Date,
  ): Promise<void> {
    await this.getPool().execute(
      `INSERT INTO project_clicks (project_slug, link, hour, count)
       VALUES (?, ?, ?, 1)
       ON DUPLICATE KEY UPDATE count = count + 1`,
      [slug, link, toDatetime(hour)],
    );
  }

  async recordVisitSource(source: string, hour: Date): Promise<void> {
    await this.getPool().execute(
      `INSERT INTO visit_sources (source, hour, count)
       VALUES (?, ?, 1)
       ON DUPLICATE KEY UPDATE count = count + 1`,
      [source, toDatetime(hour)],
    );
  }

  async recordTagClick(
    tag: string,
    origin: TagOrigin,
    hour: Date,
  ): Promise<void> {
    await this.getPool().execute(
      `INSERT INTO tag_clicks (tag, origin, hour, count)
       VALUES (?, ?, ?, 1)
       ON DUPLICATE KEY UPDATE count = count + 1`,
      [tag, origin, toDatetime(hour)],
    );
  }
}

export { MariadbAnalyticsTracker };
