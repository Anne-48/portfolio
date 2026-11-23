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
    expect(where(response)).toBe(`${BASE}/?ref=${source}`);
  });

  it("every source is accepted as a visit source", () => {
    for (const [, source] of SHORT_LINKS) {
      expect(toVisitSource(source)).toBe(source);
    }
  });

  it("drops any other query string of the short link", () => {
    expect(where(call("/i?utm_source=x"))).toBe(`${BASE}/?ref=instagram`);
  });

  it("only the exact path is a short link", () => {
    // not a redirect, the page is just rendered in the default locale
    expect(call("/instagram").status).toBe(200);
    expect(call("/i/extra").status).toBe(200);
  });
});

// where the request is really served, set by a rewrite
const rewritten = (response: Response) =>
  response.headers.get("x-middleware-rewrite");

describe("proxy locale", () => {
  it("serves a path without prefix in the default locale, address kept", () => {
    const response = call("/projects");

    expect(response.status).toBe(200);
    expect(where(response)).toBeNull();
    expect(rewritten(response)).toBe(`${BASE}/pt/projects`);
    expect(rewritten(call("/"))).toBe(`${BASE}/pt`);
  });

  it("sends the default locale prefix to the address without it", () => {
    const response = call("/pt/projects/d48");

    expect(response.status).toBe(307);
    expect(where(response)).toBe(`${BASE}/projects/d48`);
    expect(where(call("/pt"))).toBe(`${BASE}/`);
  });

  it("keeps the query string when the prefix goes away", () => {
    expect(where(call("/pt/explore?tags=go"))).toBe(
      `${BASE}/explore?tags=go`,
    );
  });

  it("lets a path of another locale through", () => {
    const response = call("/en/projects");

    expect(response.status).toBe(200);
    expect(where(response)).toBeNull();
    expect(rewritten(response)).toBeNull();
  });
});
