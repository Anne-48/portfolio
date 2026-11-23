// tests/components/tags/tags.test.ts
import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ICON_TAGS, hasIcon } from "@/components/tags/tags";

const svgs = readdirSync("public/tags")
  .filter(file => file.endsWith(".svg"))
  .map(file => file.replace(/\.svg$/, ""));

describe("tags", () => {
  it("every svg has a tag in tags.ts", () => {
    expect(svgs.filter(name => !hasIcon(name))).toEqual([]);
  });

  it("every tag in tags.ts has an svg", () => {
    expect(ICON_TAGS.filter(tag => !svgs.includes(tag))).toEqual([]);
  });
});
