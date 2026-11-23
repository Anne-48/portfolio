// tests/server/core/use-cases/send-contact-message.test.ts
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { makeSendContactMessage } from "@/server/core/use-cases/send-contact-message";

const raw = {
  name: "Maria",
  email: "maria@example.com",
  message: "uma mensagem com tamanho suficiente",
  captchaToken: "token",
};

function setup() {
  const captcha = { verify: vi.fn(async () => true) };
  const mailer = { send: vi.fn(async () => {}) };
  return { captcha, mailer, send: makeSendContactMessage(captcha, mailer) };
}

describe("sendContactMessage", () => {
  beforeEach(() => {
    // the use case logs failures, keep the test output clean
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("sends the clean message when everything is valid", async () => {
    const { send, captcha, mailer } = setup();

    expect(await send({ ...raw, name: "  Maria  " })).toBe("ok");
    expect(captcha.verify).toHaveBeenCalledWith("token");
    expect(mailer.send).toHaveBeenCalledWith({
      name: "Maria",
      email: raw.email,
      message: raw.message,
    });
  });

  it("returns invalid without calling the captcha", async () => {
    const { send, captcha, mailer } = setup();

    expect(await send({ ...raw, email: "maria" })).toBe("invalid");
    expect(captcha.verify).not.toHaveBeenCalled();
    expect(mailer.send).not.toHaveBeenCalled();
  });

  it("returns captcha when the token is missing", async () => {
    const { send, captcha } = setup();

    expect(await send({ ...raw, captchaToken: "" })).toBe("captcha");
    expect(await send({ ...raw, captchaToken: undefined })).toBe("captcha");
    expect(captcha.verify).not.toHaveBeenCalled();
  });

  it("returns captcha and does not send when the captcha fails", async () => {
    const { send, captcha, mailer } = setup();
    captcha.verify.mockResolvedValue(false);

    expect(await send(raw)).toBe("captcha");
    expect(mailer.send).not.toHaveBeenCalled();
  });

  it("returns error when the captcha check throws", async () => {
    const { send, captcha, mailer } = setup();
    captcha.verify.mockRejectedValue(new Error("timeout"));

    expect(await send(raw)).toBe("error");
    expect(mailer.send).not.toHaveBeenCalled();
  });

  it("returns error when sending the email throws", async () => {
    const { send, mailer } = setup();
    mailer.send.mockRejectedValue(new Error("smtp down"));

    expect(await send(raw)).toBe("error");
  });
});
