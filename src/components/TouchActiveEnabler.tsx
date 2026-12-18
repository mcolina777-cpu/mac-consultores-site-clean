"use client";

import { useEffect } from "react";

/**
 * Enables CSS :active pseudo-class feedback on iOS Safari touch interactions
 * by registering a passive no-op touchstart listener on the document.
 */
export default function TouchActiveEnabler() {
  useEffect(() => {
    const noop = () => {};
    document.addEventListener("touchstart", noop, { passive: true });
    return () => {
      document.removeEventListener("touchstart", noop);
    };
  }, []);

  return null;
}
