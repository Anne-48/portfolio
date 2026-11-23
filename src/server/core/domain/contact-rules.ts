type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

// simple check, the real confirmation of the email is replying to the message
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// returns the clean message, or null if any field is invalid
function toContactMessage(raw: {
  name: unknown;
  email: unknown;
  message: unknown;
}): ContactMessage | null {
  if (
    typeof raw.name !== "string" ||
    typeof raw.email !== "string" ||
    typeof raw.message !== "string"
  ) {
    return null;
  }

  const name = raw.name.trim();
  const email = raw.email.trim();
  const message = raw.message.trim();

  if (name.length < 1 || name.length > 100) return null;
  if (email.length > 254 || !EMAIL.test(email)) return null;
  if (message.length < 10 || message.length > 5000) return null;

  return { name, email, message };
}

export { toContactMessage };
export type { ContactMessage };
