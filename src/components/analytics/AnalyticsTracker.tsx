"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  trackPageView,
  trackVisitSource,
} from "@/app/[locale]/analytics/analytics";
import { isLocale } from "@/server/core/domain/locale-rules";
import { pickVisitSource } from "./visit-source";

// the source is sent once per tab, not on every page
const SOURCE_SENT = "visit-source-sent";

// takes ?ref= out of the address bar, so a copied link does not carry it
function hideRef() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has("ref")) return;

  url.searchParams.delete("ref");
  window.history.replaceState(window.history.state, "", url);
}

// true only the first time in this tab
function isFirstVisitInTab(): boolean {
  try {
    if (sessionStorage.getItem(SOURCE_SENT)) return false;
    sessionStorage.setItem(SOURCE_SENT, "1");
  } catch {
    // storage can be blocked, then the source may be counted again
  }
  return true;
}

// renders nothing, only reports the visit
function AnalyticsTracker() {
  const pathname = usePathname();

  // every route change is a page view, /pt/projects/d48 becomes /projects/d48
  useEffect(() => {
    const [, locale = "", ...rest] = pathname.split("/");
    if (!isLocale(locale)) return;

    trackPageView(`/${rest.join("/")}`, locale).catch(() => {});
  }, [pathname]);

  useEffect(() => {
    // the source is read before the address bar is cleaned
    const source = isFirstVisitInTab()
      ? pickVisitSource(
          window.location.search,
          document.referrer,
          window.location.hostname,
        )
      : null;
    hideRef();

    if (source) trackVisitSource(source).catch(() => {});
  }, []);

  return null;
}

export { AnalyticsTracker };
