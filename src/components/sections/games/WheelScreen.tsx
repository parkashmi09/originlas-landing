"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bet, Choice, Field, Frame, Tabs, still } from "./shared";

// 40 segments: every other one is 0×, the rest cycle through the paying multipliers.
const N = 40;
const SEG = 360 / N;
const PAYS = [1.5, 2, 1.5, 3, 1.5, 2, 1.5, 5];
const MULTS = Array.from({ length: N }, (_, i) => (i % 2 ? 0 : PAYS[(i / 2) % PAYS.length]));
const LEGEND: [number, string][] = [[0, "var(--deep)"], [1.5, "var(--accent)"], [2, "var(--gold)"], [3, "var(--rose)"], [5, "var(--gold-hi)"]];
const colour = (m: number) => LEGEND.find(([v]) => v === m)![1];

/** One wedge from the centre (50,50), clockwise from the top. */
function wedge(i: number) {
  const pt = (deg: number, r: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return `${(50 + r * Math.cos(a)).toFixed(3)} ${(50 + r * Math.sin(a)).toFixed(3)}`;
  };
  const a = i * SEG, b = a + SEG;
  return `M${pt(a, 16)}L${pt(a, 48)}A48 48 0 0 1 ${pt(b, 48)}L${pt(b, 16)}A16 16 0 0 0 ${pt(a, 16)}Z`;
}
// Rotation that brings segment i's centre under the top pointer, at least `turns` turns past `from`.
const aim = (from: number, i: number, turns: number) => {
  const target = (360 - (i * SEG + SEG / 2)) % 360;
  return from + turns * 360 + ((target - (from % 360) + 360) % 360);
};

/** Wheel, 2D: every 4s the wheel spins (ease-out) to a random segment; the landed one glows and its multiplier pops. */
export function WheelScreen() {
  const [s, setS] = useState({ n: 0, at: 6, rot: aim(0, 6, 0), landed: true });

  useEffect(() => {
    if (still()) return;
    let later = 0;
    const t = setInterval(() => {
      const at = Math.floor(Math.random() * N);
      setS((p) => ({ n: p.n, at, rot: aim(p.rot, at, 4), landed: false }));
      later = window.setTimeout(() => setS((p) => ({ ...p, n: p.n + 1, landed: true })), 3000);
    }, 4000);
    return () => { clearInterval(t); clearTimeout(later); };
  }, []);

  const m = MULTS[s.at];
  return (
    <Frame panel={<>
      <Tabs />
      <Field label="Amount" value="XX" />
      <Choice label="Risk" options={["Low", "Medium", "High"]} on={1} />
      <Choice label="Segments" options={["10", "20", "30", "40", "50"]} on={3} />
      <Bet className="mt-auto">Bet</Bet>
    </>}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[4cqh] p-[4cqmin]">
        <div className="relative aspect-square h-[72cqh] max-w-[80cqw]">
          <svg viewBox="0 0 100 100" className="size-full drop-shadow-[0_10px_24px_rgb(0_0_0/.55)]">
            <circle cx="50" cy="50" r="49.5" fill="var(--deep)" stroke="var(--line-gold)" />
            <g style={{ transform: `rotate(${s.rot}deg)`, transformOrigin: "50px 50px" }} className="transition-transform duration-[3000ms] ease-[cubic-bezier(.15,.75,.2,1)]">
              {MULTS.map((v, i) => {
                const hit = s.landed && i === s.at;
                return <path key={i} d={wedge(i)} fill={colour(v)} stroke={hit ? "var(--gold-hi)" : "rgb(0 0 0 / .35)"} strokeWidth={hit ? 1.2 : 0.3} opacity={s.landed && !hit ? 0.7 : 1} className={cn("transition-opacity duration-300", hit && "drop-shadow-[0_0_3px_var(--gold-hi)]")} />;
              })}
            </g>
            <circle cx="50" cy="50" r="16" fill="var(--deep)" stroke="var(--gold)" strokeWidth=".8" />
            {/* the gold pointer */}
            <path d="M45.5 0h9L50 9Z" fill="var(--gold)" stroke="var(--deep)" strokeWidth=".6" />
          </svg>
          <span key={s.n} className={cn("tnum absolute inset-0 grid place-items-center text-[clamp(12px,6cqmin,34px)] font-bold transition-opacity", m ? "text-gold-hi" : "text-muted", s.landed ? "motion-safe:animate-[g-pop_400ms_var(--ease-out)_both]" : "opacity-0")}>{m}×</span>
        </div>
        {/* the multipliers on the wheel */}
        <div className="tnum flex flex-wrap justify-center gap-[1.4cqw] text-[.95em] font-semibold">
          {LEGEND.map(([v, c]) => (
            <span key={v} className={cn("flex items-center gap-[.5em] rounded-full bg-deep/80 px-[.8em] py-[.35em] shadow-[inset_0_0_0_1px_var(--line)] transition-shadow", s.landed && v === m && "shadow-[inset_0_0_0_1px_var(--gold)] text-gold-hi")}>
              <span className="size-[.8em] rounded-full shadow-[inset_0_0_0_1px_rgb(255_255_255/.15)]" style={{ background: c }} />{v}×
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}
