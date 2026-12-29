"use client";

import type { Faro } from "@grafana/faro-web-sdk";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// speed, page views and errors as visitors get them are sent to loki, anonymous
async function start(): Promise<Faro> {
  // loaded after the page
  const { ErrorsInstrumentation, WebVitalsInstrumentation, initializeFaro } =
    await import("@grafana/faro-web-sdk");

  return initializeFaro({
    url: "/faro/collect",
    app: { name: "anne48dev-browser" },
    sessionTracking: { enabled: false },
    instrumentations: [
      new ErrorsInstrumentation(),
      new WebVitalsInstrumentation(),
    ],
    beforeSend: item => {
      const { browser, page, sdk, app } = item.meta;
      return {
        ...item,
        meta: {
          app,
          sdk: { version: sdk?.version },
          page: { url: page?.url?.split(/[?#]/)[0] },
          browser: { name: browser?.name, mobile: browser?.mobile },
        },
      };
    },
  });
}

function RealUserMonitoring() {
  const pathname = usePathname();
  const faro = useRef<Promise<Faro> | null>(null);

  useEffect(() => {
    // staging and the local site would mix with the real visits
    if (window.location.hostname !== "anne48.dev") return;

    faro.current ??= start();
    // a blocked script must not become an error of the page
    faro.current.then(({ api }) => api.pushEvent("page_view")).catch(() => {});
  }, [pathname]);

  return null;
}

export { RealUserMonitoring };
