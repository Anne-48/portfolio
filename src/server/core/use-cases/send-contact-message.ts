import type { CaptchaVerifier, ContactMailer } from "@/server/ports/contact";
import { toContactMessage } from "@/server/core/domain/contact-rules";

// invalid: bad field, captcha: bot, error: failed to verify or send
type ContactResult = "ok" | "invalid" | "captcha" | "error";

function makeSendContactMessage(
  captcha: CaptchaVerifier,
  mailer: ContactMailer,
) {
  return async (raw: {
    name: unknown;
    email: unknown;
    message: unknown;
    captchaToken: unknown;
  }): Promise<ContactResult> => {
    const message = toContactMessage(raw);
    if (message === null) return "invalid";

    // without a token the captcha fails
    if (typeof raw.captchaToken !== "string" || raw.captchaToken === "") {
      return "captcha";
    }

    try {
      if (!(await captcha.verify(raw.captchaToken))) return "captcha";
      await mailer.send(message);
      return "ok";
    } catch (error) {
      console.error("contact message failed", error);
      return "error";
    }
  };
}

type SendContactMessage = ReturnType<typeof makeSendContactMessage>;

export { makeSendContactMessage };
export type { ContactResult, SendContactMessage };
