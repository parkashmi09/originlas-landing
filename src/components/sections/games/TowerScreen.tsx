"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bet, Choice, Field, Frame, Gem, Mine, Tabs, still, times } from "./shared";

const ROWS = 8, COLS = 4; // easy: one trap in four per row
const MULT = Array.from({ length: ROWS }, (_, r) => (4 / 3) ** (r + 1) * 0.98);
// cell states: 0 closed, 1 safe pick, 2 trap pick, 3 trap shown at round end
type Climb = { cells: number[][]; row: number; end: "" | "won" | "lost" };
const empty = () => Array.from({ length: ROWS }, () => Array(COLS).fill(0));
const STILL: Climb = { cells: empty().map((c, r) => (r < 3 ? c.map((_, i) => (i === [1, 3, 0][r] ? 1 : 0)) : c)), row: 3, end: "" };

/** Tower, 2D: the highlight climbs row by row, picking a tile; a trap ends the climb, a cash-out banks it. Then reset. */
export function TowerScreen() {
  const [c, setC] = useState<Climb>(STILL);

  useEffect(() => {
    if (still()) return;
    let traps: number[] = [], stop = 0, pause = 0, cur: Climb = start();
    function start(): Climb {
      traps = Array.from({ length: ROWS }, () => Math.floor(Math.random() * COLS));
      stop = 3 + Math.floor(Math.random() * (ROWS - 2));
      return { cells: empty(), row: 0, end: "" };
    }
    const reveal = (cells: number[][]) => cells.map((row, r) => row.map((s, i) => s || (traps[r] === i ? 3 : 0)));
    const t = setInterval(() => {
      if (pause) { pause--; if (!pause) cur = start(); }
      else {
        const r = cur.row, cells = cur.cells.map((x) => [...x]);
        // mostly a safe pick, so a climb gets somewhere before a trap
        const pick = Math.random() < 0.14 ? traps[r] : [0, 1, 2, 3].filter((i) => i !== traps[r])[Math.floor(Math.random() * 3)];
        cells[r][pick] = pick === traps[r] ? 2 : 1;
        if (pick === traps[r]) { cur = { cells: reveal(cells), row: r, end: "lost" }; pause = 3; }
        else if (r + 1 >= stop) { cur = { cells: reveal(cells), row: r, end: "won" }; pause = 3; }
        else cur = { cells, row: r + 1, end: "" };
      }
      setC(cur);
    }, 700);
    return () => clearInterval(t);
  }, []);

  const banked = c.end === "won" ? c.row : c.row - 1;
  return (
    <Frame panel={<>
      <Tabs />
      <Field label="Amount" value="XX" />
      <Choice label="Difficulty" options={["Easy", "Medium", "Hard"]} on={0} />
      <Field label={`Total profit (${times(banked >= 0 ? MULT[banked] : 1)})`} value="XX" />
      <Bet className="mt-auto">{c.end ? "Bet" : "Cash out"}</Bet>
    </>}>
      <div className="absolute inset-[4cqmin] mx-auto flex max-w-[min(100%,120cqh)] flex-col-reverse gap-[1.2cqh]">
        {c.cells.map((row, r) => {
          const on = r === c.row && !c.end;
          return (
            <div key={r} className="flex min-h-0 flex-1 items-stretch gap-[1.2cqmin]">
              <span className={cn("tnum grid w-[16%] shrink-0 place-items-center rounded-md text-[clamp(9px,2.6cqmin,14px)] font-semibold", r <= banked ? "text-gold-hi" : on ? "text-text" : "text-muted/70")}>{times(MULT[r])}</span>
              {row.map((s, i) => (
                <div key={`${i}-${s}`} className={cn("grid min-w-0 flex-1 place-items-center", s ? "rounded-[10%] bg-deep/90 motion-safe:animate-[g-flip_.35s_var(--ease-out)_both]" : "g-tile",
                  on && !s && "shadow-[inset_0_0_0_1.5px_var(--gold),0_0_14px_-4px_var(--gold)]", s === 1 && "shadow-[inset_0_0_0_1px_var(--line-gold)]",
                  s === 2 && "bg-(--rose)/25 shadow-[inset_0_0_0_1.5px_var(--rose)]", s === 3 && "opacity-40", r > c.row && !s && "opacity-55")}>
                  {s === 1 && <Gem className="h-[70%]" />}
                  {s >= 2 && <Mine className="h-[70%]" />}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </Frame>
  );
}
