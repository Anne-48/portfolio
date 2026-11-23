import type { AnalyticsTracker } from "@/server/ports/analytics";
import type { ProjectRepository } from "@/server/ports/projects";
import { isLocale } from "@/server/core/domain/locale-rules";
import {
  LINK_TARGETS,
  PROJECT_LINKS,
  STATIC_PAGES,
  TAG_ORIGINS,
  isOneOf,
  startOfHourUtc,
  toVisitSource,
} from "@/server/core/domain/analytics-rules";

const SLUG = /^[a-z0-9-]{1,100}$/;
// detail pages of projects and side-quests
const DETAIL_PAGE = /^\/(?:projects|side-quests)\/([a-z0-9-]{1,100})$/;

function makeTrackAnalytics(
  tracker: AnalyticsTracker,
  projects: ProjectRepository,
  // injectable clock, so tests control the hour
  now: () => Date = () => new Date(),
) {
  const hour = () => startOfHourUtc(now());

  const projectExists = (slug: string) =>
    SLUG.test(slug) && projects.exists(slug);

  async function pageView(page: string, locale: string): Promise<void> {
    if (!isLocale(locale)) return;

    const detailMatch = DETAIL_PAGE.exec(page);
    const isValidPage =
      isOneOf(STATIC_PAGES, page) ||
      (detailMatch !== null && projectExists(detailMatch[1]));
    if (!isValidPage) return;

    await tracker.recordPageView(page, locale, hour());
  }

  async function linkClick(target: string): Promise<void> {
    if (!isOneOf(LINK_TARGETS, target)) return;
    await tracker.recordLinkClick(target, hour());
  }

  async function projectClick(slug: string, link: string): Promise<void> {
    if (!isOneOf(PROJECT_LINKS, link) || !projectExists(slug)) return;
    await tracker.recordProjectClick(slug, link, hour());
  }

  async function visitSource(value: string): Promise<void> {
    const source = toVisitSource(value);
    if (source === null) return;
    await tracker.recordVisitSource(source, hour());
  }

  async function tagClick(tag: string, origin: string): Promise<void> {
    if (!isOneOf(TAG_ORIGINS, origin)) return;

    const tagExists = projects.listTags().some(t => t.name === tag);
    if (!tagExists) return;

    await tracker.recordTagClick(tag, origin, hour());
  }

  return { pageView, linkClick, projectClick, visitSource, tagClick };
}

type TrackAnalytics = ReturnType<typeof makeTrackAnalytics>;

export { makeTrackAnalytics };
export type { TrackAnalytics };
