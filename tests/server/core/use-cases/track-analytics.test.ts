// tests/server/core/use-cases/track-analytics.test.ts
import { beforeEach, describe, expect, it } from "vitest";
import { makeTrackAnalytics } from "@/server/core/use-cases/track-analytics";
import type { AnalyticsTracker } from "@/server/ports/analytics";
import type { ProjectRepository } from "@/server/ports/projects";

const HOUR = new Date("2026-11-22T15:00:00.000Z");

// each call is saved as [method, ...arguments], the hour is always the last one
let calls: unknown[][];

const tracker: AnalyticsTracker = {
  recordPageView: async (...args) => void calls.push(["page", ...args]),
  recordLinkClick: async (...args) => void calls.push(["link", ...args]),
  recordProjectClick: async (...args) => void calls.push(["project", ...args]),
  recordVisitSource: async (...args) => void calls.push(["source", ...args]),
  recordTagClick: async (...args) => void calls.push(["tag", ...args]),
};

// only the two methods the use case reads
const projects: Pick<ProjectRepository, "exists" | "listTags"> = {
  exists: slug => slug === "d48",
  listTags: () => [{ name: "go", total: 1 }],
};

const track = makeTrackAnalytics(
  tracker,
  projects as ProjectRepository,
  () => new Date("2026-11-22T15:42:10Z"),
);

beforeEach(() => {
  calls = [];
});

describe("pageView", () => {
  it("counts a fixed page in the hour of the clock", async () => {
    await track.pageView("/projects", "pt");

    expect(calls).toEqual([["page", "/projects", "pt", HOUR]]);
  });

  it("counts the detail page of a project that exists", async () => {
    await track.pageView("/projects/d48", "en");

    expect(calls).toEqual([["page", "/projects/d48", "en", HOUR]]);
  });

  it.each([
    ["/projects/nope", "pt"],
    ["/projects/D48", "pt"],
    ["/admin", "pt"],
    ["/projects", "fr"],
  ])("ignores %s in %s", async (page, locale) => {
    await track.pageView(page, locale);

    expect(calls).toEqual([]);
  });
});

describe("linkClick", () => {
  it("counts a known target", async () => {
    await track.linkClick("github");

    expect(calls).toEqual([["link", "github", HOUR]]);
  });

  it("ignores an unknown target", async () => {
    await track.linkClick("twitter");

    expect(calls).toEqual([]);
  });
});

describe("projectClick", () => {
  it("counts a link of a project that exists", async () => {
    await track.projectClick("d48", "repo");

    expect(calls).toEqual([["project", "d48", "repo", HOUR]]);
  });

  it.each([
    ["d48", "docs"],
    ["nope", "live"],
  ])("ignores %s with link %s", async (slug, link) => {
    await track.projectClick(slug, link);

    expect(calls).toEqual([]);
  });
});

describe("visitSource", () => {
  it.each(["instagram", "linkedin", "github", "readme", "curriculo", "direct"])(
    "counts %s",
    async source => {
      await track.visitSource(source);

      expect(calls).toEqual([["source", source, HOUR]]);
    },
  );

  it("normalizes the value before counting", async () => {
    await track.visitSource("  LinkedIn.com ");

    expect(calls).toEqual([["source", "linkedin.com", HOUR]]);
  });

  it.each(["internal", "", "a b", "<script>"])("ignores %j", async source => {
    await track.visitSource(source);

    expect(calls).toEqual([]);
  });
});

describe("tagClick", () => {
  it("counts a tag that exists", async () => {
    await track.tagClick("go", "home_icon");

    expect(calls).toEqual([["tag", "go", "home_icon", HOUR]]);
  });

  it.each([
    ["nope", "home_icon"],
    ["go", "footer"],
  ])("ignores tag %s from %s", async (tag, origin) => {
    await track.tagClick(tag, origin);

    expect(calls).toEqual([]);
  });
});
