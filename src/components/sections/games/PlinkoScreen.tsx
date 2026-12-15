"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bet, Choice, Field, Frame, Tabs, still } from "./shared";

const ROWS = 8;
const S = 9.6; // peg spacing, viewBox units
const TOP = 9;
const RH = 7.6; // row height
const SLOT_Y = TOP + ROWS * RH;
const MULTS = [8, 3, 1.4, 1.1, 0.6, 1.1, 1.4, 3, 8];
const peg = (r: number, i: number) => ({ x: 50 + (i - (r + 2) / 2) * S, y: TOP + r * RH });
type Ball = { id: number; x: number; y: number; hit: string };

/** A ball's stops: the drop, one bounce per row (random left/right), then the slot it lands in. */
function path() {
  const pts = [{ x: 50, y: 0, hit: "" }];
  let k = 0;
  for (let r = 0; r < ROWS; r++) {
    const p = peg(r, k + 1);
    pts.push({ x: p.x, y: p.y - 2.2, hit: `${r}-${k + 1}` });
    if (Math.random() < 0.5) k++;
  }
  pts.push({ x: 50 + (k - 4) * S, y: SLOT_Y + 2, hit: "" });
  return { pts, slot: k };
}

/** Plinko, 2D: balls drop through the peg triangle and light the multiplier slot they land in. */
export function PlinkoScreen() {
  const [balls, setBalls] = useState<Ball[]>([{ id: 0, ...peg(3, 2), y: peg(3, 2).y - 2.2, hit: "3-2" }]);
  const [lit, setLit] = useState({ n: 0, slot: 4 });

  useEffect(() => {
    if (still()) return;
    const SEG = 150;
    let raf = 0, id = 1, next = 0;
    let live: { id: number; t0: number; pts: { x: number; y: number; hit: string }[]; slot: number }[] = [];
    const frame = (now: number) => {
      if (now >= next) { live.push({ id: id++, t0: now, ...path() }); next = now + 700; }
      const out: Ball[] = [];
      live = live.filter((b) => {
        const f = (now - b.t0) / SEG;
        const i = Math.floor(f);
        if (i >= b.pts.length - 1) { setLit((l) => ({ n: l.n + 1, slot: b.slot })); return false; }
        const a = b.pts[i], z = b.pts[i + 1], k = f - i;
        // falls with gravity, with a small hop off the peg it just left
        out.push({ id: b.id, x: a.x + (z.x - a.x) * k, y: a.y + (z.y - a.y) * k * k - (i > 0 ? 6 * k * (1 - k) : 0), hit: k < 0.35 ? a.hit : "" });
        return true;
      });
      setBalls(out);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const hits = new Set(balls.map((b) => b.hit));
  return (
    <Frame panel={<>
      <Tabs />
      <Field label="Amount" value="XX" />
      <Choice label="Risk" options={["Low", "Medium", "High"]} on={1} />
      <Field label="Rows" value={ROWS} />
      <Bet className="mt-auto">Bet</Bet>
    </>}>
      <svg viewBox={`0 0 100 ${SLOT_Y + 8}`} className="absolute inset-[4cqmin] size-[calc(100%-8cqmin)]">
        {Array.from({ length: ROWS }, (_, r) => Array.from({ length: r + 3 }, (_, i) => {
          const p = peg(r, i), on = hits.has(`${r}-${i}`);
          return <circle key={`${r}-${i}`} cx={p.x} cy={p.y} r={on ? 1.15 : 0.85} fill={on ? "var(--gold-hi)" : "var(--text)"} opacity={on ? 1 : 0.75} />;
        }))}
        {MULTS.map((m, k) => {
          const x = 50 + (k - 4) * S, edge = Math.abs(k - 4) / 4, on = lit.n > 0 && lit.slot === k;
          return (
            <g key={`${k}-${on ? lit.n : 0}`} className={cn(on && "motion-safe:animate-[g-pop_.35s_var(--ease-out)_both] [transform-box:fill-box] [transform-origin:center]")}>
              <rect x={x - S / 2 + 0.5} y={SLOT_Y} width={S - 1} height={6} rx={1.2}
                fill={on ? "var(--gold-hi)" : edge > 0.6 ? "var(--gold)" : edge > 0.3 ? "#6f8f5a" : "var(--elevated)"} opacity={on ? 1 : 0.35 + edge * 0.55} />
              <text x={x} y={SLOT_Y + 4.1} textAnchor="middle" fontSize="2.5" fontWeight="700" fill={on || edge > 0.6 ? "var(--ink)" : "var(--text)"}>{m}×</text>
            </g>
          );
        })}
        {balls.map((b) => <circle key={b.id} cx={b.x} cy={b.y} r={1.5} fill="var(--gold-hi)" className="drop-shadow-[0_0_3px_var(--gold)]" />)}
      </svg>
    </Frame>
  );
}
