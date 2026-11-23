// tests/server/core/domain/analytics-rules.test.ts
import { describe, expect, it } from "vitest";
import {
  LINK_TARGETS,
  isOneOf,
  startOfHourUtc,
  toVisitSource,
} from "@/server/core/domain/analytics-rules";

describe("toVisitSource", () => {
  it.each(["instagram", "linkedin", "readme", "direct", "linkedin.com"])(
    "accepts %s",
    source => {
      expect(toVisitSource(source)).toBe(source);
    },
  );

  it("normalizes case and spaces", () => {
    expect(toVisitSource("  Instagram ")).toBe("instagram");
  });

  it("ignores navigation inside the site", () => {
    expect(toVisitSource("internal")).toBeNull();
  });

  it.each(["", "a b", "a/b", "x".repeat(101), "<script>"])(
    "rejects %j",
    source => {
      expect(toVisitSource(source)).toBeNull();
    },
  );
});

describe("startOfHourUtc", () => {
  it("drops minutes, seconds and milliseconds", () => {
    const hour = startOfHourUtc(new Date("2026-11-22T15:42:10.500Z"));

    expect(hour.toISOString()).toBe("2026-11-22T15:00:00.000Z");
  });

  it("does not change the date it receives", () => {
    const date = new Date("2026-11-22T15:42:10.500Z");
    startOfHourUtc(date);

    expect(date.toISOString()).toBe("2026-11-22T15:42:10.500Z");
  });
});

describe("isOneOf", () => {
  it("checks a value against a list at run time", () => {
    expect(isOneOf(LINK_TARGETS, "github")).toBe(true);
    expect(isOneOf(LINK_TARGETS, "twitter")).toBe(false);
  });
});
