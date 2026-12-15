"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bet, Choice, Field, Frame, Tabs, rand, still, times, useCount } from "./shared";

/** Dice, 2D: a roll-over slider. Every 2.5s the handle moves, then a roll lands in the hexagon (win gold, loss rose). */
export function DiceScreen() {
  const [s, setS] = useState({ n: 0, over: 50.5, roll: 72.4, live: true });
  const shown = useCount(s.roll, s.n);
  const win = s.roll > s.over;
  const chance = 100 - s.over;

  useEffect(() => {
    if (still()) return;
    let later = 0;
    const t = setInterval(() => {
      const over = Math.round(rand(25, 75) * 2) / 2;
      setS((p) => ({ ...p, over, live: false }));
      later = window.setTimeout(() => setS((p) => ({ n: p.n + 1, over, roll: Math.round(rand(0, 100) * 100) / 100, live: true })), 700);
    }, 2500);
    return () => { clearInterval(t); clearTimeout(later); };
  }, []);

  const stats = [["Payout", times(99 / chance)], ["Roll over", s.over.toFixed(2)], ["Win chance", `${chance.toFixed(2)} %`]];
  return (
    <Frame panel={<>
      <Tabs />
      <Field label="Amount" value="XX" />
      <Field label="Payout" value={times(99 / chance)} />
      <Field label="Win chance" value={`${chance.toFixed(2)} %`} />
      <Choice label="Range type" options={["Roll over", "Roll under"]} on={0} />
      <Bet className="mt-auto">Bet</Bet>
    </>}>
      <div className="absolute inset-0 flex flex-col justify-center gap-[9cqh] px-[7cqw] pt-[6cqh]">
        <div className="relative">
          {/* the roll */}
          <div className={cn("absolute bottom-full mb-[5cqh] -translate-x-1/2 transition-[left,opacity] duration-[450ms] ease-[var(--ease-out)]", !s.live && "opacity-40")} style={{ left: `${s.roll}%` }}>
            <svg viewBox="0 0 52 58" className="h-[15cqh] min-h-9 drop-shadow-[0_6px_14px_rgb(0_0_0/.5)]">
              <path d="M26 2 50 15v28L26 56 2 43V15Z" fill="var(--deep)" stroke={win ? "var(--gold)" : "var(--rose)"} strokeWidth="2.5" />
            </svg>
            <span className={cn("tnum absolute inset-0 grid place-items-center text-[clamp(11px,3.6cqmin,22px)] font-bold", win ? "text-gold-hi" : "text-(--rose)")}>{shown.toFixed(2)}</span>
          </div>
          {/* tick labels */}
          <div className="tnum relative mb-[3cqh] h-[1.2em] text-[.95em] text-muted">
            {[0, 25, 50, 75, 100].map((v) => <span key={v} className="absolute -translate-x-1/2" style={{ left: `${v}%` }}>{v}</span>)}
          </div>
          {/* the track: under the handle loses (rose), over it wins (gold) */}
          <div className="rounded-full bg-deep/90 p-[1.6cqh] shadow-[inset_0_0_0_1px_var(--line)]">
            <div className="relative h-[2.4cqh] min-h-2 rounded-full">
              <span className="absolute inset-y-0 left-0 rounded-l-full bg-(--rose) transition-[width] duration-500" style={{ width: `${s.over}%` }} />
              <span className="absolute inset-y-0 right-0 rounded-r-full [background:var(--grad-gold)] transition-[width] duration-500" style={{ width: `${chance}%` }} />
              {s.n > 0 && <span key={s.n} className={cn("absolute -inset-[1.6cqh] rounded-full motion-safe:animate-[g-flash_900ms_ease-out_both]", win ? "bg-gold-hi/60" : "bg-(--rose)/60")} />}
              <span className="absolute top-1/2 grid h-[7cqh] min-h-6 w-[5cqh] min-w-5 -translate-1/2 place-items-center rounded-md bg-text shadow-[0_4px_10px_rgb(0_0_0/.5)] transition-[left] duration-500 ease-[var(--ease-out)]" style={{ left: `${s.over}%` }}>
                <span className="h-1/2 w-[3px] rounded-full bg-ink/30 shadow-[-5px_0_0_rgb(20_17_10/.3),5px_0_0_rgb(20_17_10/.3)]" />
              </span>
            </div>
          </div>
        </div>
        {/* the panel's numbers, on the stage when the panel hides */}
        <div className="grid grid-cols-3 gap-[2cqw] @min-[520px]:hidden">
          {stats.map(([l, v]) => <Field key={l} label={l} value={v} />)}
        </div>
      </div>
    </Frame>
  );
}
