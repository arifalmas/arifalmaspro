"use client";

import { useEffect } from "react";

/** Opens the service row named in the URL hash, so links like /hire-me#growth-marketing land on an open row. */
export function OpenFromHash() {
  useEffect(() => {
    const open = () => {
      const row = document.getElementById(window.location.hash.slice(1));
      if (row instanceof HTMLDetailsElement) {
        row.open = true;
        row.scrollIntoView();
      }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
