"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Scrolls to the top of the page on every route change — without this,
// Next.js keeps the browser's current scroll position when navigating.
const ScrollToTop = () => {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
