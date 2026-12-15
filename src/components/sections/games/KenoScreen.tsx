"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bet, Choice, Field, Frame, Gem, Tabs, still } from "./shared";

const PAYOUT = [0, 0, 0, 1.4, 2.2, 4, 8, 20, 60, 250, 1000];
// Ticks per round: 10 draws, then a hold on the result before the next round.
const DRAWS = 10, ROUND = 15;
const ten = () => {
  const all = Array.from({ length: 40 }, (_, i) => i + 1);
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  return all.slice(0, DRAWS);
};

/** Keno, 2D: 10 picked numbers (gold edge) on a 40-tile grid; a draw lights 10 numbers one by one every 0.45s. */
export function KenoScreen() {
  // fixed first round so the server and the still frame render the same board
  const [s, setS] = useState({ picks: [3, 7, 12, 15, 19, 22, 26, 31, 34, 38], draw: [7, 18, 22, 5, 31, 40, 12, 27, 2, 34], k: DRAWS });

  useEffect(() => {
    if (still()) return;
    const t = setInterval(() => setS((p) => (p.k + 1 < ROUND ? { ...p, k: p.k + 1 } : { picks: ten(), draw: ten(), k: 0 })), 450);
    return () => clearInterval(t);
  }, []);

  const drawn = s.draw.slice(0, Math.min(s.k, DRAWS));
  const hits = drawn.filter((d) => s.picks.includes(d)).length;
  return (
    <Frame panel={<>
      <Tabs />
      <Field label="Amount" value="XX" />
      <Choice label="Risk" options={["Low", "Medium", "High"]} on={1} />
      <div className="grid grid-cols-2 gap-1 font-semibold">
        <span className="rounded-lg bg-deep/80 py-[.6em] text-center shadow-[inset_0_0_0_1px_var(--line)]">Auto pick</span>
        <span className="rounded-lg bg-deep/80 py-[.6em] text-center text-muted shadow-[inset_0_0_0_1px_var(--line)]">Clear</span>
      </div>
      <Bet className="mt-auto">Bet</Bet>
    </>}>
      <div className="absolute inset-0 flex flex-col justify-center gap-[3cqh] px-[5cqw] py-[5cqh]">
        <p className="tnum text-center text-[1.05em] font-semibold text-muted">Hits <span className="text-gold-hi">{hits}</span> / {DRAWS}</p>
        {/* width from both axes so the 8:5 grid never outgrows its box (it ran into the pay row on square stages) */}
        <div className="mx-auto grid aspect-[8/5] w-[min(88cqw,99cqh)] grid-cols-8 gap-[1.2cqmin]">
          {Array.from({ length: 40 }, (_, i) => i + 1).map((n) => {
            const picked = s.picks.includes(n), on = drawn.includes(n), hit = on && picked;
            return (
              <span key={n} className={cn("g-tile tnum relative grid place-items-center text-[clamp(9px,3.2cqmin,18px)] font-semibold transition-[opacity,box-shadow] duration-300", picked && "shadow-[inset_0_0_0_2px_var(--gold)] text-gold", on && !hit && "opacity-35", hit && "shadow-[inset_0_0_0_2px_var(--gold-hi),0_0_14px_var(--gold)]")}>
                {hit ? <Gem key={`${s.draw.join()}-${n}`} className="h-[70%] motion-safe:animate-[g-pop_350ms_var(--ease-out)_both]" /> : n}
              </span>
            );
          })}
        </div>
        {/* payout ladder: hits → multiplier, the current hits lit */}
        <div className="tnum mx-auto grid w-full max-w-[88cqw] grid-cols-11 gap-[.6cqw] text-center text-[.8em]">
          {PAYOUT.map((v, h) => (
            <span key={h} className={cn("rounded-md bg-deep/80 py-[.4em] shadow-[inset_0_0_0_1px_var(--line)] transition-colors", h === hits ? "text-gold-hi shadow-[inset_0_0_0_1px_var(--gold)]" : "text-muted")}>
              <b className="block font-semibold">{v}×</b>{h}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}
