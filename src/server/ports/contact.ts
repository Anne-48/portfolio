import type { ContactMessage } from "@/server/core/domain/contact-rules";

// sends the form message to the site owner's inbox
interface ContactMailer {
  send(message: ContactMessage): Promise<void>;
}

// confirms the form was not sent by a bot
interface CaptchaVerifier {
  verify(token: string): Promise<boolean>;
}

export type { CaptchaVerifier, ContactMailer };
