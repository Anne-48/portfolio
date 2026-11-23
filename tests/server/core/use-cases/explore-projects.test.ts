// tests/server/core/use-cases/explore-projects.test.ts
import { describe, expect, it, vi } from "vitest";
import type { ProjectRepository } from "@/server/ports/projects";
import type { Project } from "@/server/core/domain/project-types";
import { makeExploreProjects } from "@/server/core/use-cases/explore-projects";

const all = [{ slug: "all" }] as Project[];
const filtered = [{ slug: "filtered" }] as Project[];

function setup() {
  const repository = {
    listTags: vi.fn(() => [
      { name: "go", total: 2 },
      { name: "react", total: 3 },
    ]),
    findAll: vi.fn(() => all),
    findByTags: vi.fn(() => filtered),
  } as unknown as ProjectRepository;
  return { repository, explore: makeExploreProjects(repository) };
}

describe("exploreProjects", () => {
  it("shows everything when no tag is given", () => {
    const { explore, repository } = setup();
    const result = explore({}, "pt");

    expect(result).toEqual({
      projects: all,
      selected: [],
      match: "or",
      kind: null,
    });
    expect(repository.findAll).toHaveBeenCalledWith("pt");
    expect(repository.findByTags).not.toHaveBeenCalled();
  });

  it("shows everything when no tag exists", () => {
    const { explore, repository } = setup();
    const result = explore({ tags: "nope,other" }, "en");

    expect(result.projects).toBe(all);
    expect(result.selected).toEqual([]);
    expect(repository.findByTags).not.toHaveBeenCalled();
  });

  it("filters by the tags that exist", () => {
    const { explore, repository } = setup();
    const result = explore({ tags: "go,nope,react" }, "pt");

    expect(result.selected).toEqual(["go", "react"]);
    expect(result.projects).toBe(filtered);
    expect(repository.findByTags).toHaveBeenCalledWith(
      ["go", "react"],
      "or",
      "pt",
    );
  });

  it("trims spaces and removes repeated tags", () => {
    const { explore } = setup();
    expect(explore({ tags: " go , go,react" }, "pt").selected).toEqual([
      "go",
      "react",
    ]);
  });

  it("uses and only when asked", () => {
    const { explore, repository } = setup();
    const result = explore({ tags: "go,react", match: "and" }, "pt");

    expect(result.match).toBe("and");
    expect(repository.findByTags).toHaveBeenCalledWith(
      ["go", "react"],
      "and",
      "pt",
    );
  });

  it("falls back to or for any other match", () => {
    const { explore } = setup();
    expect(explore({ tags: "go", match: "xor" }, "pt").match).toBe("or");
  });
});
