import type { Translations } from "@/i18n/translations";
import type { ContactResult } from "@/server/core/use-cases/send-contact-message";

type ContactStatusProps = {
  result: ContactResult | null;
  labels: Translations["contact"]["status"];
};

function ContactStatus({ result, labels }: ContactStatusProps) {
  // nothing was sent yet
  if (result === null) return null;

  return (
    <p
      role={result === "ok" ? "status" : "alert"}
      className={result === "ok" ? "text-accent" : "text-red-400"}
    >
      {labels[result]}
    </p>
  );
}

export { ContactStatus };
