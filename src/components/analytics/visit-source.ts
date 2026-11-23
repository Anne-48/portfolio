// no ref and no referrer: typed address, bookmark or an app that hides the origin
const DIRECT = "direct";

// ?ref=value wins, otherwise the domain of the referrer
// null means the visit comes from the site itself, so it is not a source
function pickVisitSource(
  search: string,
  referrer: string,
  hostname: string,
): string | null {
  const ref = new URLSearchParams(search).get("ref");
  if (ref) return ref;
  if (!referrer) return DIRECT;

  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    const own = hostname.replace(/^www\./, "");
    return host === own ? null : host;
  } catch {
    return null;
  }
}

export { pickVisitSource };
