import type { Locale } from "@/server/core/domain/locale-rules";

// sections of the site: each one has a tab and its sheet has the same color
const SECTIONS = [
  { key: "home", path: "", color: "bg-home" },
  { key: "projects", path: "/projects", color: "bg-projects" },
  { key: "sideQuests", path: "/side-quests", color: "bg-side-quests" },
  { key: "explore", path: "/explore", color: "bg-explore" },
  { key: "about", path: "/about", color: "bg-about" },
  { key: "contact", path: "/contact", color: "bg-contact" },
] as const;

type Section = (typeof SECTIONS)[number];

// section of a url like /pt/projects/d48, pages without a tab (credits) have none
function findSection(pathname: string, locale: Locale): Section | undefined {
  const rest = pathname.slice(`/${locale}`.length);

  return SECTIONS.find(section =>
    section.path === ""
      ? rest === ""
      : rest === section.path || rest.startsWith(`${section.path}/`),
  );
}

export { SECTIONS, findSection };
