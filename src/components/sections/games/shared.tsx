"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Pieces every 2D game screen uses: the frame (control panel + stage), panel fields and the two tile icons.
// Money stays "XX" (section 22); only the game's own numbers (rolls, multipliers, chances) show, under a Demo tag.
export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const rand = (a: number, b: number) => a + Math.random() * (b - a);
export const times = (m: number) => `${m.toFixed(2)}×`;

/**
 * Fills its parent. The control panel sits left (or below, `bottom`) and hides under 520px of width. The stage is a
 * size container, so stage parts size by cqw/cqh/cqmin of the stage. `--game-pb` lets a host keep a caption clear.
 */
export function Frame({ panel, bottom, children }: { panel: ReactNode; bottom?: boolean; children: ReactNode }) {
  return (
    <div aria-hidden="true" className="g-screen @container absolute inset-0 select-none text-text">
      <div className={cn("absolute inset-0 flex gap-[1.6cqw] p-[2cqw] text-[clamp(10px,1.35cqw,13px)] pb-[var(--game-pb,2cqw)]", bottom && "flex-col-reverse")}>
        <div className={cn("g-glass hidden shrink-0 gap-[1.4cqw] p-[1.8cqw] @min-[520px]:flex", bottom ? "items-end" : "w-[29%] flex-col")}>{panel}</div>
        <div className="g-glass flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          {/* the tag has its own row, so it never sits on the game (owner: it covered Crash's chips on phones) */}
          <div className="flex shrink-0 justify-end px-2 pt-1.5"><span className="flex items-center gap-1 rounded-full bg-deep/80 px-2 py-0.5 text-[9px] font-semibold tracking-[.2em] text-text uppercase shadow-[inset_0_0_0_1px_var(--line-gold)]"><span className="vs-dot size-1 rounded-full bg-[#e5484d]" />Live preview</span></div>
          <div className="relative min-h-0 flex-1 [container-type:size]">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function Tabs({ className }: { className?: string }) {
  return (
    <div className={cn("flex rounded-full bg-deep/80 p-[3px] font-semibold", className)}>
      <span className="flex-1 rounded-full bg-elevated px-3 py-[.55em] text-center">Manual</span>
      <span className="flex-1 px-3 py-[.55em] text-center text-muted">Auto</span>
    </div>
  );
}

export function Field({ label, value, className }: { label: string; value: ReactNode; className?: string }) {
  return (
    <div className={cn("min-w-0", className)}>
      <p className="mb-[.4em] text-[.9em] text-muted">{label}</p>
      <p className="tnum truncate rounded-lg bg-deep/80 px-[.8em] py-[.6em] font-semibold shadow-[inset_0_0_0_1px_var(--line)]">{value}</p>
    </div>
  );
}

export function Choice({ label, options, on }: { label: string; options: string[]; on: number }) {
  return (
    <div>
      <p className="mb-[.4em] text-[.9em] text-muted">{label}</p>
      <div className="flex gap-1 rounded-lg bg-deep/80 p-[3px]">
        {options.map((o, i) => <span key={o} className={cn("flex-1 truncate rounded-md py-[.5em] text-center text-[.9em] font-semibold", i === on ? "bg-elevated text-gold shadow-[inset_0_0_0_1px_var(--line-gold)]" : "text-muted")}>{o}</span>)}
      </div>
    </div>
  );
}

export function Bet({ children = "Bet", className }: { children?: ReactNode; className?: string }) {
  return <span className={cn("flex items-center justify-center rounded-lg py-[.9em] text-[1.05em] font-bold tracking-[.08em] text-ink uppercase [background:var(--grad-pill)] shadow-[0_8px_20px_-10px_rgb(226_198_130/.6)]", className)}>{children}</span>;
}

/** Counts 0 → `to` over `ms` each time `run` changes (run 0 = show `to` as is, the still frame). */
export function useCount(to: number, run: number, ms = 450) {
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      setV(to * (1 - (1 - k) ** 3));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, run, ms]);
  return v;
}

export function Gem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className}>
      <path d="M20 4 34 14 20 36 6 14Z" fill="var(--gold)" />
      <path d="M20 4 26 14 20 36 14 14Z" fill="var(--gold-hi)" />
      <path d="M6 14h28L20 36Z" fill="var(--accent)" opacity=".55" />
      <path d="M14 14h12l-6 22Z" fill="var(--gold-hi)" opacity=".6" />
    </svg>
  );
}

export function Mine({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className}>
      <g stroke="var(--rose)" strokeWidth="3" strokeLinecap="round"><path d="M20 4v6M20 30v6M4 20h6M30 20h6M9 9l4 4M27 27l4 4M31 9l-4 4M13 27l-4 4" /></g>
      <circle cx="20" cy="20" r="10" fill="var(--rose)" />
      <circle cx="16.5" cy="16.5" r="3" fill="#fff" opacity=".55" />
    </svg>
  );
}
