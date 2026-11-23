// tests/components/analytics/visit-source.test.ts
import { describe, expect, it } from "vitest";
import { pickVisitSource } from "@/components/analytics/visit-source";

const HOST = "anne48.dev";

describe("pickVisitSource", () => {
  it("uses ?ref= when it is there", () => {
    expect(pickVisitSource("?ref=newsletter", "", HOST)).toBe("newsletter");
  });

  it("ref wins over the referrer", () => {
    const referrer = "https://www.linkedin.com/feed/";

    expect(pickVisitSource("?ref=curriculo", referrer, HOST)).toBe("curriculo");
  });

  it("uses the domain of the referrer, without www", () => {
    const referrer = "https://www.linkedin.com/feed/";

    expect(pickVisitSource("", referrer, HOST)).toBe("linkedin.com");
  });

  it("no ref and no referrer is a direct visit", () => {
    expect(pickVisitSource("", "", HOST)).toBe("direct");
  });

  it("an empty ref does not count as a ref", () => {
    expect(pickVisitSource("?ref=", "", HOST)).toBe("direct");
  });

  it("navigation inside the site is not a source", () => {
    expect(pickVisitSource("", "https://anne48.dev/pt", HOST)).toBeNull();
    expect(pickVisitSource("", "https://www.anne48.dev/pt", HOST)).toBeNull();
  });

  it("a referrer that is not a url is not a source", () => {
    expect(pickVisitSource("", "not a url", HOST)).toBeNull();
  });
});
