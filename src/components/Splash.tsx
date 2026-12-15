"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { preloadAll } from "@/lib/preload";

const MIN = 1400; // long enough to read as an intro, not a stall
const MAX = 5000; // a slow link never holds the page longer than this

/**
 * The opening loader (owner: "attractive splash, loader type"). A gold ring draws itself as the hero art, fonts and page
 * load, the name rises letter by letter, then the curtain lifts and the rest of the media loads in the background.
 */
export function Splash() {
  const [p, setP] = useState(0);
  const [gone, setGone] = useState(false);
  const [unmounted, setUnmounted] = useState(false);
  const target = useRef(0.08);

  useEffect(() => {
    const t0 = performance.now();
    const lenis = (window as unknown as { origoLenis?: { stop: () => void; start: () => void } | null }).origoLenis;
    document.documentElement.style.overflow = "hidden";
    lenis?.stop();

    // three things gate the page: fonts, the hero picture, the window load
    const steps = [
      document.fonts.ready,
      new Promise<void>((r) => {
        const img = [...document.querySelectorAll<HTMLImageElement>("#top img")].find((i) => i.offsetParent);
        if (!img || img.complete) r(); else { img.addEventListener("load", () => r(), { once: true }); img.addEventListener("error", () => r(), { once: true }); }
      }),
      new Promise<void>((r) => (document.readyState === "complete" ? r() : addEventListener("load", () => r(), { once: true }))),
    ];
    steps.forEach((s) => s.then(() => { target.current = Math.min(1, target.current + 0.92 / steps.length); }));

    let raf = 0;
    const tick = () => {
      const t = performance.now() - t0;
      // creep ahead slowly while waiting, so the bar never looks frozen
      const goal = t > MAX ? 1 : Math.min(Math.max(target.current, Math.min(0.9, t / MAX)), t < MIN ? t / MIN : 1);
      setP((v) => {
        const n = v + (goal - v) * 0.12;
        return goal - n < 0.004 ? goal : n;
      });
      if (goal >= 1 && t >= MIN) {
        setP(1);
        setTimeout(() => setGone(true), 250);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!gone) return;
    document.documentElement.style.overflow = "";
    (window as unknown as { origoLenis?: { start: () => void } | null }).origoLenis?.start();
    const t = setTimeout(() => setUnmounted(true), 900);
    const idle = (window as Window & { requestIdleCallback?: (f: () => void) => number }).requestIdleCallback ?? ((f: () => void) => setTimeout(f, 1200));
    idle(() => void preloadAll());
    return () => clearTimeout(t);
  }, [gone]);

  if (unmounted) return null;
  const pct = Math.round(p * 100);
  return (
    <div role="status" aria-live="polite" aria-label={`Loading ${site.name}, ${pct}%`} data-gone={gone || undefined} className="splash">
      <div className="splash-glow" aria-hidden="true" />
      <div className="splash-core">
        <svg viewBox="0 0 120 120" className="splash-ring" aria-hidden="true">
          <defs>
            <linearGradient id="splash-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3e6b0" />
              <stop offset=".5" stopColor="#d9c27e" />
              <stop offset="1" stopColor="#9c7f3e" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="none" stroke="rgb(217 194 126 / .12)" strokeWidth="1" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="rgb(217 194 126 / .14)" strokeWidth="7" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="url(#splash-g)" strokeWidth="7" strokeLinecap="round"
            pathLength={100} strokeDasharray="100" strokeDashoffset={100 - p * 100} transform="rotate(-90 60 60)" />
          <g className="splash-orbit"><circle cx="60" cy="8" r="2.4" fill="#f3e6b0" /></g>
        </svg>
        <p className="splash-name" aria-hidden="true">
          {site.name.split("").map((c, i) => <span key={i} style={{ animationDelay: `${150 + i * 90}ms` }}>{c}</span>)}
        </p>
        <p className="splash-tag" aria-hidden="true">Original games studio</p>
        <div className="splash-bar" aria-hidden="true"><span style={{ transform: `scaleX(${p})` }} /></div>
        <p className="splash-pct" aria-hidden="true">{String(pct).padStart(2, "0")}%</p>
      </div>
    </div>
  );
}
