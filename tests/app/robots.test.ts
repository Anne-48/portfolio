// tests/app/robots.test.ts

import { describe, expect, it } from "vitest";
import robots from "@/app/robots";

describe("robots", () => {
  it("blocks the explore filters in every locale, not the plain page", () => {
    expect(robots().rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: ["/explore?", "/en/explore?"],
    });
  });
});
