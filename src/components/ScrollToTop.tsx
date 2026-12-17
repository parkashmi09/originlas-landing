"use client";

import { useEffect, useState } from "react";

/**
 * Floating "back to top" button (V1 · gold ring, owner's pick). Fades in after the first screen, sits bottom-right,
 * and glides smoothly to the top — using the page's Lenis when on (desktop), native smooth scroll otherwise.
 */
export function ScrollToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(scrollY > innerHeight * 0.8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const lenis = (window as unknown as { origoLenis?: { scrollTo: (y: number) => void } | null }).origoLenis;
    if (lenis) lenis.scrollTo(0);
    else scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-40 inline-flex size-12 items-center justify-center rounded-full bg-deep text-gold shadow-e3 shadow-[inset_0_0_0_1px_rgb(217_194_126/.4)] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-gold/60 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
