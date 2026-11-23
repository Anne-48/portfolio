// tests/server/core/domain/locale-rules.test.ts
import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  LOCALES,
  isLocale,
} from "@/server/core/domain/locale-rules";

describe("isLocale", () => {
  it("accepts the supported locales", () => {
    expect(isLocale("pt")).toBe(true);
    expect(isLocale("en")).toBe(true);
  });

  it("rejects anything else", () => {
    expect(isLocale("es")).toBe(false);
    expect(isLocale("PT")).toBe(false);
    expect(isLocale("")).toBe(false);
  });
});

describe("DEFAULT_LOCALE", () => {
  it("is one of the supported locales", () => {
    expect(LOCALES).toContain(DEFAULT_LOCALE);
  });
});
