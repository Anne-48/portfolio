import type {
  LinkTarget,
  ProjectLink,
  TagOrigin,
} from "@/server/core/domain/analytics-rules";
import type { Locale } from "@/server/core/domain/locale-rules";

// where the site records its analytics
interface AnalyticsTracker {
  recordPageView(page: string, locale: Locale, hour: Date): Promise<void>;
  recordLinkClick(target: LinkTarget, hour: Date): Promise<void>;
  recordProjectClick(
    slug: string,
    link: ProjectLink,
    hour: Date,
  ): Promise<void>;
  recordVisitSource(source: string, hour: Date): Promise<void>;
  recordTagClick(tag: string, origin: TagOrigin, hour: Date): Promise<void>;
}

export type { AnalyticsTracker };
