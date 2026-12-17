"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Smooth, eased scrolling for the whole page (owner: "smoothly scroll"). Section links scroll to their section, which
 * stops below the fixed header (scroll-margin-top), without putting #id in the address bar (owner: no hash in the URL).
 * Open dialogs and menus keep native scrolling. Lenis is off for reduced motion; the links still work there.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // touch screens keep the phone's own scrolling (owner: iPhone lags); Lenis only for mouse and trackpad
    const lenis = reduced || matchMedia("(pointer: coarse)").matches ? null : new Lenis({ autoRaf: true, lerp: 0.09, prevent: (node) => !!node.closest("[role=dialog]") });
    (window as unknown as { origoLenis?: Lenis | null }).origoLenis = lenis; // sections that scroll the page themselves use it too

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      if (!id || id === "main" || e.metaKey || e.ctrlKey || e.shiftKey) return; // the skip link keeps native focus moving
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      // a frame later, so a closing phone menu has released its scroll lock first
      requestAnimationFrame(() => {
        const top = el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(el).scrollMarginTop || "0");
        if (lenis) lenis.scrollTo(top);
        else scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
      });
    };
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("click", onClick); lenis?.destroy(); };
  }, []);
  return null;
}
