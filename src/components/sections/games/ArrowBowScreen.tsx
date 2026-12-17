"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bet, Field, Frame, Tabs, rand, still, times } from "./shared";

// rings from the centre out: the closer the arrow lands, the more it pays (demo multipliers)
const RINGS = [{ r: 0.12, x: 10 }, { r: 0.3, x: 4 }, { r: 0.55, x: 1.8 }, { r: 0.8, x: 1.1 }, { r: 1, x: 0.4 }];
export const payFor = (d: number) => RINGS.find((g) => d <= g.r)?.x ?? 0;

/** Arrow Bow, 2D: an arrow flies from the bow to the target; its distance from the centre sets the payout. */
export function ArrowBowScreen() {
  const [s, setS] = useState({ n: 0, dx: 0.08, dy: -0.05, flying: false });
  const d = Math.hypot(s.dx, s.dy);
  const pay = payFor(d);

  useEffect(() => {
    if (still()) return;
    let later = 0;
    const t = setInterval(() => {
      // aim: mostly near the middle, now and then wide
      const a = rand(0, Math.PI * 2), r = Math.random() ** 1.6 * 1.15;
      setS((p) => ({ n: p.n + 1, dx: Math.cos(a) * r, dy: Math.sin(a) * r, flying: true }));
      later = window.setTimeout(() => setS((p) => ({ ...p, flying: false })), 650);
    }, 2600);
    return () => { clearInterval(t); clearTimeout(later); };
  }, []);

  // the target sits right; R is its radius in % of the stage height
  const R = 30, cx = 64, cy = 52;
  return (
    <Frame panel={<>
      <Tabs />
      <Field label="Amount" value="XX" />
      <Field label="Bullseye pays" value={times(10)} />
      <Field label="Last shot" value={s.flying ? "…" : pay ? times(pay) : "Miss"} />
      <Bet className="mt-auto">Shoot</Bet>
    </>}>
      <div className="absolute inset-0">
        {/* the target */}
        <div className="absolute aspect-square -translate-1/2" style={{ left: `${cx}%`, top: `${cy}%`, height: `${R * 2}%` }}>
          {RINGS.slice().reverse().map((g, i) => (
            <span key={g.r} className={cn("absolute top-1/2 left-1/2 -translate-1/2 rounded-full", i % 2 ? "bg-deep" : "bg-surface", g.r <= 0.12 && "bg-[var(--gold)]")} style={{ width: `${g.r * 100}%`, height: `${g.r * 100}%`, boxShadow: "inset 0 0 0 1px var(--line-gold)" }} />
          ))}
        </div>
        {/* the bow */}
        <svg viewBox="0 0 40 120" className="absolute top-1/2 left-[6%] h-[56%] -translate-y-1/2 overflow-visible">
          <path d="M8 4 Q40 60 8 116" fill="none" stroke="var(--gold)" strokeWidth="5" strokeLinecap="round" />
          <path d="M8 4 L8 116" stroke="var(--text)" strokeOpacity=".6" strokeWidth="1.2" />
        </svg>
        {/* the arrow: leaves the bow, lands on the target */}
        <span key={s.n} className={cn("absolute h-[3px] w-[13%] origin-right -translate-y-1/2 rounded-full bg-text shadow-[0_0_10px_var(--gold-hi)] transition-[left,top] duration-[600ms] ease-[cubic-bezier(.3,.1,.3,1)]", "after:absolute after:-right-1 after:top-1/2 after:size-2 after:-translate-y-1/2 after:rotate-45 after:bg-gold-hi")}
          style={s.flying ? { left: "6%", top: "50%" } : { left: `calc(${cx}% + ${s.dx * R}cqh - 13%)`, top: `calc(${cy}% + ${s.dy * R}cqh)` }} />
        {/* the result */}
        <p className={cn("tnum absolute top-[6%] left-[6%] text-[clamp(20px,10cqmin,64px)] leading-none font-bold transition-opacity", s.flying ? "opacity-0" : "opacity-100", pay >= 1 ? "t-gold" : "text-(--rose)")}>{pay ? times(pay) : "Miss"}</p>
      </div>
    </Frame>
  );
}
