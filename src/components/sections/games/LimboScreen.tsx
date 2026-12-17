"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bet, Field, Frame, Tabs, still, times, useCount } from "./shared";

const TARGETS = [1.5, 2, 3, 5, 10];
// shortcut: a demo draw with Limbo's shape (99% return, long tail), capped for the screen; the real result comes from the RNG
const draw = () => Math.min(0.99 / (1 - Math.random()), 9999);

/** Limbo, 2D: pick a target, the multiplier counts up from 1.00× and lands; at or over the target wins (gold), under loses (rose). */
export function LimboScreen() {
  const [s, setS] = useState({ n: 0, target: 2, x: 3.47, past: [1.24, 5.6, 2.02, 1.01, 12.4, 1.88, 3.1] });
  const shown = useCount(s.x - 1, s.n, 700) + 1;
  const win = s.x >= s.target;
  const chance = 99 / s.target;

  useEffect(() => {
    if (still()) return;
    const t = setInterval(() => setS((p) => {
      const x = Math.round(draw() * 100) / 100;
      return { n: p.n + 1, target: TARGETS[Math.floor(Math.random() * TARGETS.length)], x, past: [p.x, ...p.past].slice(0, 7) };
    }), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <Frame panel={<>
      <Tabs />
      <Field label="Amount" value="XX" />
      <Field label="Target payout" value={times(s.target)} />
      <Field label="Win chance" value={`${chance.toFixed(2)} %`} />
      <Bet className="mt-auto">Bet</Bet>
    </>}>
      <div className="absolute inset-0 flex flex-col px-[5cqw] pt-[2cqh] pb-[4cqh]">
        {/* the last rounds, newest first */}
        <div className="tnum flex gap-[1.2cqw] overflow-hidden">
          {s.past.map((x, i) => (
            <span key={`${s.n}-${i}`} className={cn("shrink-0 rounded-full px-[.8em] py-[.3em] text-[.95em] font-semibold shadow-[inset_0_0_0_1px_var(--line)]", x >= 2 ? "text-gold-hi" : "text-muted")}>{times(x)}</span>
          ))}
        </div>
        {/* the result */}
        <div className="relative grid flex-1 place-items-center">
          <span aria-hidden="true" className={cn("absolute size-[46cqmin] rounded-full blur-2xl transition-colors duration-500", s.n === 0 ? "bg-gold/10" : win ? "bg-gold/20" : "bg-(--rose)/15")} />
          <div className="relative text-center">
            <p className={cn("tnum text-[clamp(40px,18cqmin,140px)] leading-none font-bold transition-colors duration-300", win ? "t-gold" : "text-(--rose)")}>{shown.toFixed(2)}×</p>
            <p className="mt-[2cqh] text-[1.05em] tracking-[.3em] text-muted uppercase">{win ? "Win" : "Under target"} · target {times(s.target)}</p>
          </div>
        </div>
        {/* the bet's numbers */}
        <div className="grid grid-cols-2 gap-[2cqw]">
          <Field label="Payout" value={times(s.target)} />
          <Field label="Win chance" value={`${chance.toFixed(2)} %`} />
        </div>
      </div>
    </Frame>
  );
}
