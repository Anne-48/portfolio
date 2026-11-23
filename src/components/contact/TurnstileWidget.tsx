import Script from "next/script";

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

// public key, safe to be in the browser
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// the script finds .cf-turnstile and adds a hidden field cf-turnstile-response to the form
function TurnstileWidget() {
  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        strategy="lazyOnload"
      />
      <div className="cf-turnstile" data-sitekey={SITE_KEY} />
    </>
  );
}

export { TurnstileWidget };
