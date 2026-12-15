"use client";

import { useEffect } from "react";
import { preloadAll } from "@/lib/preload";

/** Once the page has loaded and gone idle, fetch the rest of the media in the background (owner: preload all). */
export function Preloader() {
  useEffect(() => {
    const idle = (window as Window & { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback ?? ((f: () => void) => setTimeout(f, 1200));
    const go = () => idle(() => void preloadAll());
    if (document.readyState === "complete") go(); else addEventListener("load", go, { once: true });
    return () => removeEventListener("load", go);
  }, []);
  return null;
}
