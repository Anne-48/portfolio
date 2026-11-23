import "server-only";
import type { CaptchaVerifier } from "@/server/ports/contact";
import { requireEnv } from "@/server/env";

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

class TurnstileVerifier implements CaptchaVerifier {
  async verify(token: string): Promise<boolean> {
    const response = await fetch(SITEVERIFY, {
      method: "POST",
      body: new URLSearchParams({
        secret: requireEnv("TURNSTILE_SECRET_KEY"),
        response: token,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`turnstile http ${response.status}`);

    const result = (await response.json()) as { success: boolean };
    return result.success === true;
  }
}

export { TurnstileVerifier };
