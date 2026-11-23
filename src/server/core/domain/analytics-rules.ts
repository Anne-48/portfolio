// fixed pages that can be counted, without the locale prefix
const STATIC_PAGES = [
  "/",
  "/projects",
  "/side-quests",
  "/explore",
  "/about",
  "/contact",
  "/credits",
] as const;

const LINK_TARGETS = ["github", "linkedin", "contact_submit"] as const;

const PROJECT_LINKS = ["live", "repo"] as const;

const TAG_ORIGINS = ["home_icon", "project_card"] as const;

// types
type StaticPage = (typeof STATIC_PAGES)[number];
type LinkTarget = (typeof LINK_TARGETS)[number];
type ProjectLink = (typeof PROJECT_LINKS)[number];
type TagOrigin = (typeof TAG_ORIGINS)[number];

// at run time, checks if a text belongs to one of the lists above
function isOneOf<T extends string>(
  list: readonly T[],
  value: string,
): value is T {
  return (list as readonly string[]).includes(value);
}

// visit source: value of ?ref= or the referrer domain
const SOURCE = /^[a-z0-9.-]{1,100}$/;

// navigation inside the site itself is not a source
const IGNORED_SOURCES = ["internal"];

// normalizes and validates a source coming from the browser
function toVisitSource(value: string): string | null {
  const source = value.trim().toLowerCase();
  if (IGNORED_SOURCES.includes(source) || !SOURCE.test(source)) {
    return null;
  }
  return source;
}

// events are aggregated per hour in utc
function startOfHourUtc(date: Date): Date {
  const hour = new Date(date);
  hour.setUTCMinutes(0, 0, 0);
  return hour;
}

export {
  STATIC_PAGES,
  LINK_TARGETS,
  PROJECT_LINKS,
  TAG_ORIGINS,
  isOneOf,
  toVisitSource,
  startOfHourUtc,
};
export type { StaticPage, LinkTarget, ProjectLink, TagOrigin };
