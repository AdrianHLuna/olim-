"use client";

import { useEffect } from "react";

/**
 * Publica la altura real del <header> (sticky) como --header-h en :root.
 * Sin esto, un Hero en min-h-screen queda header + 100vh de alto total.
 */
export default function HeaderHeightVar() {
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const setVar = () => {
      document.documentElement.style.setProperty("--header-h", `${header.getBoundingClientRect().height}px`);
    };

    setVar();
    const observer = new ResizeObserver(setVar);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return null;
}
