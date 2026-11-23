// tests/i18n/paths.test.ts
import { describe, expect, it } from "vitest";
import { localePath, splitPath } from "@/i18n/paths";

describe("localePath", () => {
  it("the default locale has no prefix", () => {
    expect(localePath("pt")).toBe("/");
    expect(localePath("pt", "")).toBe("/");
    expect(localePath("pt", "/projects")).toBe("/projects");
    expect(localePath("pt", "/projects/d48")).toBe("/projects/d48");
  });

  it("the other locales have their prefix", () => {
    expect(localePath("en")).toBe("/en");
    expect(localePath("en", "/projects")).toBe("/en/projects");
    expect(localePath("en", "/projects/d48")).toBe("/en/projects/d48");
  });
});

describe("splitPath", () => {
  it.each([
    ["/", "pt", ""],
    ["/projects", "pt", "/projects"],
    ["/projects/d48", "pt", "/projects/d48"],
    ["/en", "en", ""],
    ["/en/projects", "en", "/projects"],
    ["/en/projects/d48", "en", "/projects/d48"],
  ] as const)("%s is locale %s and path %j", (pathname, locale, path) => {
    expect(splitPath(pathname)).toEqual({ locale, path });
  });

  it("a path that only starts like a locale is not one", () => {
    expect(splitPath("/english")).toEqual({ locale: "pt", path: "/english" });
  });

  it("is the opposite of localePath", () => {
    for (const locale of ["pt", "en"] as const) {
      for (const path of ["", "/about", "/projects/d48"]) {
        expect(splitPath(localePath(locale, path))).toEqual({ locale, path });
      }
    }
  });
});
