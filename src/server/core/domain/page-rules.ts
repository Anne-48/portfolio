// fixed pages of the site, without the locale prefix
const STATIC_PAGES = [
  "/",
  "/projects",
  "/side-quests",
  "/explore",
  "/about",
  "/contact",
  "/credits",
] as const;

type StaticPage = (typeof STATIC_PAGES)[number];

export { STATIC_PAGES };
export type { StaticPage };
