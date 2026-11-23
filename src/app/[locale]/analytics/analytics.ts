"use server";

import { trackAnalytics } from "@/server/container";

// analytics must never break the site, so a failure here is swallowed
async function safely(task: () => Promise<void>): Promise<void> {
  try {
    await task();
  } catch {
    // nothing to do, the event is just lost
  }
}

// the use case validates every value, so plain strings are enough here
async function trackPageView(page: string, locale: string): Promise<void> {
  await safely(() => trackAnalytics.pageView(page, locale));
}

async function trackLinkClick(target: string): Promise<void> {
  await safely(() => trackAnalytics.linkClick(target));
}

async function trackProjectClick(slug: string, link: string): Promise<void> {
  await safely(() => trackAnalytics.projectClick(slug, link));
}

async function trackVisitSource(value: string): Promise<void> {
  await safely(() => trackAnalytics.visitSource(value));
}

async function trackTagClick(tag: string, origin: string): Promise<void> {
  await safely(() => trackAnalytics.tagClick(tag, origin));
}

export {
  trackPageView,
  trackLinkClick,
  trackProjectClick,
  trackVisitSource,
  trackTagClick,
};
