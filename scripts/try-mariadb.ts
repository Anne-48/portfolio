import { MariadbAnalyticsTracker } from "@/server/adapters/mariadb/analytics";
import { getPool } from "@/server/adapters/mariadb/client";

async function main() {
  const tracker = new MariadbAnalyticsTracker(getPool);
  const hour = new Date("2026-11-22T14:00:00Z");

  await tracker.recordPageView("/projects", "pt", hour);
  await tracker.recordPageView("/projects", "pt", hour);
  await tracker.recordLinkClick("github", hour);
  await tracker.recordProjectClick("my-project", "repo", hour);
  await tracker.recordVisitSource("github.com", hour);
  await tracker.recordTagClick("go", "home_icon", hour);

  for (const table of [
    "page_views",
    "link_clicks",
    "project_clicks",
    "visit_sources",
    "tag_clicks",
  ]) {
    const [rows] = await getPool().query(`SELECT * FROM ${table}`);
    console.log(table, rows);
  }
  await getPool().end();
}

main();
