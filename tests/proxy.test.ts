// tests/proxy.test.ts
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { proxy } from "@/proxy";
import { toVisitSource } from "@/server/core/domain/analytics-rules";

const BASE = "http://localhost:3000";

const call = (path: string) => proxy(new NextRequest(`${BASE}${path}`));
const where = (response: Response) => response.headers.get("location");

const SHORT_LINKS = [
  ["/c", "curriculo"],
  ["/g", "github"],
  ["/i", "instagram"],
  ["/l", "linkedin"],
  ["/rm", "readme"],
] as const;

describe("proxy short links", () => {
  it.each(SHORT_LINKS)("%s goes to the home with ref=%s", (path, source) => {
    const response = call(path);

    expect(response.status).toBe(307);
    expect(where(response)).toBe(`${BASE}/pt?ref=${source}`);
  });

  it("every source is accepted as a visit source", () => {
    for (const [, source] of SHORT_LINKS) {
      expect(toVisitSource(source)).toBe(source);
    }
  });

  it("drops any other query string of the short link", () => {
    expect(where(call("/i?utm_source=x"))).toBe(`${BASE}/pt?ref=instagram`);
  });

  it("only the exact path is a short link", () => {
    expect(where(call("/instagram"))).toBe(`${BASE}/pt/instagram`);
    expect(where(call("/i/extra"))).toBe(`${BASE}/pt/i/extra`);
  });
});

describe("proxy locale", () => {
  it("adds the default locale to a path without one", () => {
    expect(where(call("/projects"))).toBe(`${BASE}/pt/projects`);
    expect(where(call("/"))).toBe(`${BASE}/pt`);
  });

  it("lets a path with a locale through", () => {
    const response = call("/en/projects");

    expect(response.status).toBe(200);
    expect(where(response)).toBeNull();
  });
});
