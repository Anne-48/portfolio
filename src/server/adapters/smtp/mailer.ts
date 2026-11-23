import "server-only";
import nodemailer from "nodemailer";
import type { ContactMailer } from "@/server/ports/contact";
import type { ContactMessage } from "@/server/core/domain/contact-rules";
import { requireEnv } from "@/server/env";

class SmtpContactMailer implements ContactMailer {
  async send({ name, email, message }: ContactMessage): Promise<void> {
    const port = Number(requireEnv("SMTP_PORT"));
    const user = requireEnv("SMTP_USER");

    // 465 uses tls directly, other ports (587) start in plain text and upgrade via starttls
    const transport = nodemailer.createTransport({
      host: requireEnv("SMTP_HOST"),
      port,
      secure: port === 465,
      auth: { user, pass: requireEnv("SMTP_PASSWORD") },
    });

    await transport.sendMail({
      from: user,
      to: requireEnv("CONTACT_TO"),
      // replying to the email goes straight to whoever wrote
      replyTo: { name, address: email },
      subject: `Contato pelo portfólio: ${name}`,
      text: `${name} <${email}>\n\n${message}`,
    });
  }
}

export { SmtpContactMailer };
