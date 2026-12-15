"use client";

import { useEffect, useState } from "react";
import { LazyVideo } from "@/components/LazyVideo";
import type { Virtual } from "@/lib/virtuals";

// Pieces both views of Section 05 use: the broadcast feed and the odds flash.
export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export type Flash = { n: number; cell: string; up: boolean } | null;

/** Every 2.8s one cell (by key) flashes up or down. Odds stay "XX"; only the marker moves. */
export function useFlash(cells: string[]): Flash {
  const [flash, setFlash] = useState<Flash>(null);
  const key = cells.join("|");
  useEffect(() => {
    if (still()) return;
    const list = key.split("|");
    const t = setInterval(() => setFlash((f) => ({ n: (f?.n ?? 0) + 1, cell: list[Math.floor(Math.random() * list.length)], up: Math.random() > .5 })), 2800);
    return () => clearInterval(t);
  }, [key]);
  return flash;
}

/** mm:ss counting up from mount (remount per sport). */
export function useClock() {
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);
  return `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
}

/** The 16:9 picture: the sport's video over the drawn ground; a missing file fires error and the ground shows through. */
export function Feed({ sport }: { sport: Virtual }) {
  const [video, setVideo] = useState(Boolean(sport.video));
  return (
    <>
      <Ground kind={sport.ground} />
      {video && <LazyVideo src={sport.video} poster={sport.poster?.src} onError={() => setVideo(false)} className="absolute inset-0 size-full object-cover" />}
      <div aria-hidden="true" className="vs-scan pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_50%,transparent_55%,rgb(0_0_0/.6))]" />
    </>
  );
}

/** The placeholder broadcast: a floodlit emerald ground drawn in SVG, a light sweeping across, runners on the tracks. */
function Ground({ kind }: { kind: Virtual["ground"] }) {
  const line = { fill: "none", stroke: "rgb(239 230 207 / .22)", strokeWidth: .5 };
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_55%,#0d4a35,var(--deep)_75%)]">
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgb(255_255_255/.025)_0_8%,transparent_8%_16%)]" />
      <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        {kind === "oval" && (
          <>
            <ellipse cx="80" cy="47" rx="70" ry="38" {...line} />
            <ellipse cx="80" cy="47" rx="30" ry="18" {...line} strokeDasharray="1.5 1.5" />
            <rect x="76" y="35" width="8" height="24" fill="rgb(217 194 126 / .18)" />
          </>
        )}
        {kind === "pitch" && (
          <>
            <rect x="12" y="10" width="136" height="72" {...line} />
            <line x1="80" y1="10" x2="80" y2="82" {...line} />
            <circle cx="80" cy="46" r="11" {...line} />
            <rect x="12" y="28" width="18" height="36" {...line} />
            <rect x="130" y="28" width="18" height="36" {...line} />
          </>
        )}
        {kind === "track" && [25, 35, 45, 55, 65, 75, 85].map((y) => <line key={y} x1="0" y1={y} x2="160" y2={y} {...line} />)}
      </svg>
      {kind === "track" && [0, 1, 2, 3, 4, 5].map((n) => (
        <span key={n} className="vs-run absolute left-[40%] h-[3%] w-[5%] rounded-full bg-gold-hi/70 blur-[1px]" style={{ top: `${((30 + n * 10) / 90) * 100 - 1.5}%`, animationDuration: `${3.6 + ((n * 7) % 5) * .25}s` }} />
      ))}
      {/* floodlight sweep */}
      <div className="vs-sweep absolute -inset-x-1/4 inset-y-0 bg-[linear-gradient(100deg,transparent_35%,rgb(243_230_176/.08)_50%,transparent_65%)]" />
    </div>
  );
}
