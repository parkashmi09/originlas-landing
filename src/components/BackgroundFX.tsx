"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import "./background-fx.css";

// Fixed decorative layer behind the page: emerald silk folds, diamond glints, gold hairlines (owner's jewellery reference).
const W = 1600;
const H = 1000;

// Seeded so server and client render the same glints (no hydration mismatch).
function seeded(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}
const rnd = seeded(20261215);
const GLINTS = Array.from({ length: 24 }, (_, i) => ({
  x: Math.round(rnd() * W), y: Math.round(rnd() * H), s: 4 + rnd() * 8,
  gold: i % 3 === 0, dur: 3 + rnd() * 4, delay: -rnd() * 7,
}));
const DOTS = Array.from({ length: 10 }, () => ({ x: Math.round(rnd() * W), y: Math.round(rnd() * H), r: .6 + rnd() * .9 }));

// Four-point star of unit radius; scaled per glint.
const STAR = "M0-1C.12-.12.12-.12 1 0 .12.12.12.12 0 1-.12.12-.12.12-1 0-.12-.12-.12-.12 0-1Z";

const RIBBONS = [
  { d: "M-200 260C200 60 520 420 900 220S1450 -40 1800 120L1800 300C1450 160 1180 420 860 420S220 300-200 480Z", a: .42, dur: 52, delay: 0 },
  { d: "M-200 720C260 520 600 820 1000 600S1500 380 1800 480L1800 620C1480 540 1240 780 960 780S300 760-200 880Z", a: .34, dur: 60, delay: -18 },
  { d: "M300 1100C520 760 760 640 1100 520S1560 220 1800 -60L1800 120C1600 360 1340 620 1120 700S600 960 520 1100Z", a: .28, dur: 40, delay: -9 },
  { d: "M-200 40C140 -20 380 140 640 80S1000 -60 1200 -100L1200 -20C980 40 820 180 600 200S120 120-200 180Z", a: .25, dur: 46, delay: -30 },
];

export function BackgroundFX() {
  const silk = useRef<SVGGElement>(null);

  useEffect(() => {
    // the parallax repaints the blurred silk each scroll frame: desktop only, phones keep it still
    if (window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 1023px)").matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (silk.current) silk.current.style.transform = `translate3d(0, ${window.scrollY * -0.05}px, 0)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg className="size-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
        <defs>
          {RIBBONS.map((r, i) => (
            <linearGradient key={i} id={`bgfx-silk-${i}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="rgb(8 127 91)" stopOpacity="0" />
              <stop offset=".38" stopColor="rgb(8 127 91)" stopOpacity={r.a} />
              <stop offset=".5" stopColor="rgb(120 220 180)" stopOpacity=".18" />
              <stop offset=".62" stopColor="rgb(8 127 91)" stopOpacity={r.a * .8} />
              <stop offset="1" stopColor="rgb(8 127 91)" stopOpacity="0" />
            </linearGradient>
          ))}
          <filter id="bgfx-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="28" /></filter>
          <filter id="bgfx-sheen" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>

        <g ref={silk} style={{ willChange: "transform" }}>
          {RIBBONS.map((r, i) => (
            <g key={i} className="bgfx-ribbon" style={{ "--dur": `${r.dur}s`, "--delay": `${r.delay}s` } as CSSProperties}>
              <path d={r.d} fill={`url(#bgfx-silk-${i})`} filter="url(#bgfx-soft)" />
              {/* thin glossy edge where the fold catches light */}
              <path d={r.d} fill="none" stroke="rgb(120 220 180 / .12)" strokeWidth="3" filter="url(#bgfx-sheen)" />
            </g>
          ))}
        </g>

        <g fill="none" stroke="rgb(217 194 126 / .18)" strokeWidth="1" vectorEffect="non-scaling-stroke">
          <circle cx="1560" cy="60" r="320" vectorEffect="non-scaling-stroke" />
          <circle cx="1560" cy="60" r="250" strokeDasharray="2 10" className="bgfx-spin" vectorEffect="non-scaling-stroke" />
          <circle cx="40" cy="960" r="200" vectorEffect="non-scaling-stroke" />
          <circle cx="60" cy="940" r="120" stroke="rgb(217 194 126 / .1)" vectorEffect="non-scaling-stroke" />
          <path d="M1100 1000L1600 420M0 330L520 0" stroke="rgb(217 194 126 / .1)" vectorEffect="non-scaling-stroke" />
        </g>

        {DOTS.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="rgb(255 255 255 / .35)" />)}
        {GLINTS.map((g, i) => (
          <g key={i} transform={`translate(${g.x} ${g.y}) scale(${g.s / 2})`}>
            <path d={STAR} className="bgfx-glint" fill={g.gold ? "#f3e6b0" : "#fff"} style={{ "--dur": `${g.dur}s`, "--delay": `${g.delay}s` } as CSSProperties} />
          </g>
        ))}
      </svg>
    </div>
  );
}
