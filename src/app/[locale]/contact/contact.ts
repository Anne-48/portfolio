"use server";

import { sendContactMessage } from "@/server/container";
import type { ContactResult } from "@/server/core/use-cases/send-contact-message";

// turnstile adds this field to the form on its own
const CAPTCHA_FIELD = "cf-turnstile-response";

async function submitContact(formData: FormData): Promise<ContactResult> {
  return sendContactMessage({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
    captchaToken: formData.get(CAPTCHA_FIELD),
  });
}

export { submitContact };
