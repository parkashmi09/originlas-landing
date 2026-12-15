"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bet, Field, Frame, Gem, Mine, Tabs, still, times } from "./shared";

const MINES = 3;
// tile states: 0 hidden, 1 gem picked, 2 mine picked, 3 gem shown at round end, 4 mine shown at round end
type Round = { tiles: number[]; gems: number; end: "" | "won" | "lost" };
const mult = (g: number) => Array.from({ length: g }, (_, i) => (25 - i) / (25 - MINES - i)).reduce((a, b) => a * b, 0.99);
const STILL: Round = { tiles: [0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], gems: 4, end: "" };

/** Mines, 2D: tiles flip one by one; a gem raises the multiplier, a mine ends the round. Then the grid resets. */
export function MinesScreen() {
  const [r, setR] = useState<Round>(STILL);

  useEffect(() => {
    if (still()) return;
    let mines = new Set<number>(), order: number[] = [], step = 0, stop = 0, pause = 0, cur: Round = r0();
    function r0(): Round {
      order = Array.from({ length: 25 }, (_, i) => i).sort(() => Math.random() - 0.5);
      mines = new Set(Array.from({ length: 25 }, (_, i) => i).sort(() => Math.random() - 0.5).slice(0, MINES));
      step = 0; stop = 3 + Math.floor(Math.random() * 5);
      return { tiles: Array(25).fill(0), gems: 0, end: "" };
    }
    const finish = (end: Round["end"], tiles: number[]) => ({ tiles: tiles.map((s, i) => s || (mines.has(i) ? 4 : 3)), gems: cur.gems, end });
    const t = setInterval(() => {
      if (pause) { pause--; if (!pause) cur = r0(); }
      else {
        const i = order[step++], tiles = [...cur.tiles];
        if (mines.has(i)) { tiles[i] = 2; cur = finish("lost", tiles); pause = 3; }
        else { tiles[i] = 1; cur = { tiles, gems: cur.gems + 1, end: "" }; if (cur.gems >= stop) { cur = finish("won", tiles); pause = 3; } }
      }
      setR(cur);
    }, 650);
    return () => clearInterval(t);
  }, []);

  return (
    <Frame panel={<>
      <Tabs />
      <Field label="Amount" value="XX" />
      <div className="grid grid-cols-2 gap-[1cqw]"><Field label="Mines" value={MINES} /><Field label="Gems" value={25 - MINES} /></div>
      <Field label={`Total profit (${times(mult(r.gems))})`} value="XX" />
      <Bet className={cn("mt-auto", !r.gems && "opacity-50")}>{r.end ? "Bet" : "Cash out"}</Bet>
    </>}>
      <div className="absolute inset-0 grid place-items-center">
        <div className={cn("grid size-[min(86cqh,86cqw)] grid-cols-5 gap-[1.6cqmin]", r.end === "lost" && "motion-safe:animate-[g-shake_.4s_ease-in-out]")}>
          {r.tiles.map((s, i) => (
            <div key={`${i}-${s ? 1 : 0}`} className={cn("grid place-items-center", s ? "rounded-[10%] bg-deep/90 shadow-[inset_0_0_0_1px_var(--line)] motion-safe:animate-[g-flip_.4s_var(--ease-out)_both]" : "g-tile",
              s === 2 && "bg-(--rose)/25 shadow-[inset_0_0_0_1.5px_var(--rose)]", s > 2 && "opacity-40")}>
              {(s === 1 || s === 3) && <Gem className="size-[62%]" />}
              {(s === 2 || s === 4) && <Mine className="size-[62%]" />}
            </div>
          ))}
        </div>
        {r.end === "won" && (
          <div className="absolute rounded-2xl bg-deep/95 px-[5cqmin] py-[3cqmin] text-center shadow-[inset_0_0_0_1.5px_var(--gold),0_20px_40px_-10px_rgb(0_0_0/.8)] motion-safe:animate-[g-pop_.35s_var(--ease-out)_both]">
            <p className="tnum t-gold text-[clamp(20px,9cqmin,48px)] font-bold">{times(mult(r.gems))}</p>
            <p className="mt-1 text-[.9em] tracking-[.2em] text-muted uppercase">Cashed out</p>
          </div>
        )}
      </div>
    </Frame>
  );
}
