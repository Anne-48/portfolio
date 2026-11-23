"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// the menu lives in the layout, so next thinks the top of the new page is already
// visible and keeps the old scroll position, this sends the page back to the top
function ScrollToTop() {
  const pathname = usePathname();
  const previous = useRef(pathname);

  useEffect(() => {
    // first render keeps the scroll the browser restored on reload
    if (previous.current === pathname) return;

    previous.current = pathname;
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export { ScrollToTop };
