// tests/server/core/domain/contact-rules.test.ts
import { describe, expect, it } from "vitest";
import { toContactMessage } from "@/server/core/domain/contact-rules";

const valid = {
  name: "Maria",
  email: "maria@example.com",
  message: "uma mensagem com tamanho suficiente",
};

describe("toContactMessage", () => {
  it("returns the message with trimmed fields", () => {
    expect(
      toContactMessage({
        name: "  Maria  ",
        email: " maria@example.com ",
        message: "  uma mensagem com tamanho suficiente  ",
      }),
    ).toEqual(valid);
  });

  it("rejects fields that are not text", () => {
    expect(toContactMessage({ ...valid, name: 1 })).toBeNull();
    expect(toContactMessage({ ...valid, email: undefined })).toBeNull();
    expect(toContactMessage({ ...valid, message: null })).toBeNull();
  });

  it("limits the name to 1-100 characters", () => {
    expect(toContactMessage({ ...valid, name: "   " })).toBeNull();
    expect(
      toContactMessage({ ...valid, name: "a".repeat(100) }),
    ).not.toBeNull();
    expect(toContactMessage({ ...valid, name: "a".repeat(101) })).toBeNull();
  });

  it("rejects an invalid email", () => {
    expect(toContactMessage({ ...valid, email: "maria" })).toBeNull();
    expect(toContactMessage({ ...valid, email: "maria@example" })).toBeNull();
    expect(
      toContactMessage({ ...valid, email: "ma ria@example.com" }),
    ).toBeNull();
  });

  it("limits the email to 254 characters", () => {
    // "@test.com" has 9 characters
    const at254 = `${"a".repeat(245)}@test.com`;
    const at255 = `${"a".repeat(246)}@test.com`;
    expect(toContactMessage({ ...valid, email: at254 })).not.toBeNull();
    expect(toContactMessage({ ...valid, email: at255 })).toBeNull();
  });

  it("limits the message to 10-5000 characters", () => {
    expect(toContactMessage({ ...valid, message: "a".repeat(9) })).toBeNull();
    expect(
      toContactMessage({ ...valid, message: "a".repeat(10) }),
    ).not.toBeNull();
    expect(
      toContactMessage({ ...valid, message: "a".repeat(5000) }),
    ).not.toBeNull();
    expect(
      toContactMessage({ ...valid, message: "a".repeat(5001) }),
    ).toBeNull();
  });
});
