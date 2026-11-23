"use client";

import { useState, useTransition } from "react";
import { trackLinkClick } from "@/app/[locale]/analytics/analytics";
import { submitContact } from "@/app/[locale]/contact/contact";
import type { Translations } from "@/i18n/translations";
import type { ContactResult } from "@/server/core/use-cases/send-contact-message";
import { ContactStatus } from "./ContactStatus";
import { ContactSuccess } from "./ContactSuccess";
import { TurnstileWidget } from "./TurnstileWidget";

type ContactFormProps = { labels: Translations["contact"] };

function ContactForm({ labels }: ContactFormProps) {
  const [result, setResult] = useState<ContactResult | null>(null);
  const [sent, setSent] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const outcome = await submitContact(formData);
      // success goes to the dialog, only errors stay under the button
      setResult(outcome === "ok" ? null : outcome);
      if (outcome === "ok") {
        form.reset();
        setSent(true);
        // only a sent message counts
        trackLinkClick("contact_submit").catch(() => {});
      }
      // each captcha token works only once
      window.turnstile?.reset();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
      <label className="block space-y-2">
        <span className="label">{labels.name}</span>
        <input name="name" required maxLength={100} className="field" />
      </label>
      <label className="block space-y-2">
        <span className="label">{labels.email}</span>
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          className="field"
        />
      </label>
      <label className="block space-y-2">
        <span className="label">{labels.message}</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          className="field"
        />
      </label>

      <TurnstileWidget />

      <button type="submit" disabled={pending} className="btn">
        {pending ? labels.sending : labels.send}
      </button>

      <ContactStatus result={result} labels={labels.status} />
      <ContactSuccess
        open={sent}
        title={labels.status.ok}
        text={labels.sentText}
        closeLabel={labels.close}
        onClose={() => setSent(false)}
      />
    </form>
  );
}

export { ContactForm };
