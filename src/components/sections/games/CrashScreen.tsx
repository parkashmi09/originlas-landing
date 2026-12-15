"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bet, Field, Frame, Tabs, still, times } from "./shared";

const K = 0.2; // growth: the multiplier is e^(K·t), 2× at about 3.5s
const XMAX = 8; // seconds on the x axis; the highest bust (4×) lands at 6.9s
const WAIT = 2.4; // the "Next round" countdown
type View = { phase: "run" | "bust" | "wait"; t: number; m: number; left: number };
const SEED = [1.42, 2.16, 1.08, 3.71, 1.55, 1.27, 2.88, 1.19, 1.64, 2.03];

/** Crash, 2D: the curve climbs with the multiplier until a random bust (1.2–4×), which joins the history strip. */
export function CrashScreen() {
  const [v, setV] = useState<View>({ phase: "run", t: Math.log(1.86) / K, m: 1.86, left: 0 });
  const [hist, setHist] = useState(SEED.map((m, id) => ({ id: -id - 1, m })));

  useEffect(() => {
    if (still()) return;
    let raf = 0, id = 0, phase: View["phase"] = "wait", t0 = performance.now(), bust = 2;
    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      if (phase === "run") {
        const m = Math.exp(K * t);
        if (m < bust) setV({ phase, t, m, left: 0 });
        else {
          phase = "bust"; t0 = now;
          const b = bust;
          setV({ phase, t: Math.log(b) / K, m: b, left: 0 });
          setHist((h) => [{ id: id++, m: b }, ...h].slice(0, 12));
        }
      } else if (phase === "bust") { if (t > 1.4) { phase = "wait"; t0 = now; } }
      else if (t < WAIT) setV({ phase, t: 0, m: 1, left: WAIT - t });
      else { phase = "run"; t0 = now; bust = 1.2 + Math.random() ** 2 * 2.8; }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const ymax = Math.max(1.8, v.m * 1.15);
  const span = ymax - 1;
  const stepY = span <= 1 ? 0.2 : span <= 2 ? 0.5 : 1;
  const px = (t: number) => (t / XMAX) * 100;
  const py = (m: number) => 100 - ((m - 1) / span) * 100;
  const pts = Array.from({ length: 41 }, (_, i) => { const t = (v.t * i) / 40; return `${px(t).toFixed(2)},${py(Math.exp(K * t)).toFixed(2)}`; });
  const bust = v.phase === "bust";

  return (
    <Frame bottom panel={<>
      <Tabs className="w-[22%]" />
      <Field label="Amount" value="XX" className="flex-1" />
      <Field label="Auto cash out" value={times(2)} className="flex-1" />
      <Bet className="w-[24%]">{v.phase === "run" ? "Cash out" : "Bet"}</Bet>
    </>}>
      {/* recent rounds */}
      <div className="absolute inset-x-[3cqw] top-[3cqh] flex gap-[1.2cqw] overflow-hidden pr-14">
        {hist.map((h, i) => (
          <span key={h.id} className={cn("tnum shrink-0 rounded-full px-[.8em] py-[.35em] text-[.9em] font-semibold", i === 0 && h.id >= 0 && "motion-safe:animate-[g-pop_.4s_var(--ease-out)_both]",
            h.m >= 2 ? "bg-gold/15 text-gold-hi shadow-[inset_0_0_0_1px_var(--line-gold)]" : "bg-deep/80 text-muted")}>{times(h.m)}</span>
        ))}
      </div>
      {/* the chart: y labels left, x labels below */}
      <div className="absolute top-[15cqh] right-[4cqw] bottom-[11cqh] left-[11cqw]">
        <div className="tnum absolute inset-y-0 -left-[1.5cqw] text-[.9em] text-muted">
          {Array.from({ length: Math.floor(span / stepY) + 1 }, (_, i) => 1 + stepY * i).map((m) => (
            <span key={m} className="absolute right-0 -translate-y-1/2 transition-[top] duration-200" style={{ top: `${py(m)}%` }}>{times(m).replace(/0×$/, "×")}</span>
          ))}
        </div>
        <div className="tnum absolute inset-x-0 -bottom-[7cqh] text-[.9em] text-muted">
          {[0, 2, 4, 6, 8].map((t) => <span key={t} className="absolute -translate-x-1/2" style={{ left: `${px(t)}%` }}>{t}s</span>)}
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <defs>
            <linearGradient id="crash-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={bust ? "var(--rose)" : "var(--gold)"} stopOpacity=".35" />
              <stop offset="1" stopColor={bust ? "var(--rose)" : "var(--gold)"} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 100H100M0 0V100" stroke="var(--line)" vectorEffect="non-scaling-stroke" />
          {v.t > 0 && <>
            <polygon points={`0,100 ${pts.join(" ")} ${px(v.t).toFixed(2)},100`} fill="url(#crash-fill)" />
            <polyline points={pts.join(" ")} fill="none" stroke={bust ? "var(--rose)" : "var(--gold-hi)"} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </>}
        </svg>
        {v.t > 0 && <span className={cn("absolute size-[2.6cqmin] -translate-1/2 rounded-full", bust ? "bg-(--rose)" : "bg-gold-hi shadow-[0_0_14px_var(--gold)]")} style={{ left: `${px(v.t)}%`, top: `${py(v.m)}%` }} />}
      </div>
      {/* the live number */}
      <div className="absolute inset-0 grid place-items-center pt-[6cqh] text-center">
        {v.phase === "wait" ? (
          <div>
            <p className="text-[clamp(11px,3cqmin,18px)] font-semibold tracking-[.2em] text-muted uppercase">Next round in</p>
            <p className="tnum mt-1 text-[clamp(26px,12cqmin,72px)] font-bold">{v.left.toFixed(1)}s</p>
            <span className="mx-auto mt-2 block h-1 w-[30cqw] overflow-hidden rounded-full bg-deep"><span className="block h-full bg-gold" style={{ width: `${(v.left / WAIT) * 100}%` }} /></span>
          </div>
        ) : (
          <div>
            <p className={cn("tnum text-[clamp(32px,17cqmin,110px)] leading-none font-bold drop-shadow-[0_4px_18px_rgb(0_0_0/.6)]", bust ? "text-(--rose)" : "t-gold")}>{times(v.m)}</p>
            {bust && <p className="mt-2 text-[clamp(11px,3.4cqmin,20px)] font-bold tracking-[.3em] text-(--rose) uppercase motion-safe:animate-[g-pop_.3s_var(--ease-out)_both]">Busted</p>}
          </div>
        )}
      </div>
    </Frame>
  );
}
