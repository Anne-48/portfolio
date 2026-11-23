const KEYS = [
  "DB_HOST",
  "DB_PORT",
  "DB_USER",
  "DB_PASSWORD",
  "DB_NAME",
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASSWORD",
  "CONTACT_TO",
  "TURNSTILE_SECRET_KEY",
  "AWS_REGION",
] as const;

type EnvKey = (typeof KEYS)[number];

// reads when called, so a missing var fails where it is used and not at build
function requireEnv(key: EnvKey): string {
  const value = process.env[key];
  if (!value) throw new Error(`missing env var: ${key}`);
  return value;
}

export {
  KEYS, // tests
  requireEnv,
};
export type { EnvKey }; // tests
