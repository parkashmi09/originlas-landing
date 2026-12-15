"use client";

import "./virtual.css";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { VIRTUALS, type Virtual } from "@/lib/virtuals";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Section 05: four virtual sports behind a tab row. Each shows a 16:9 "broadcast" (the video when it loads, else a drawn
 * emerald ground with a scoreboard and a clock) and a read-only odds panel under it. Odds are always "XX" (section 22);
 * only the up/down marker flashes. The tabs advance every 10s until the visitor picks one.
 */
export function VirtualSports() {
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  const sport = VIRTUALS[at];

  useEffect(() => {
    if (held || still()) return;
    const t = setInterval(() => setAt((i) => (i + 1) % VIRTUALS.length), 10000);
    return () => clearInterval(t);
  }, [held]);

  const pick = (i: number) => { setHeld(true); setAt((i + VIRTUALS.length) % VIRTUALS.length); };

  return (
    <section id="virtual" aria-label="Virtual sports" className="relative mx-auto max-w-[1380px] px-5 py-24 md:px-8 lg:py-32">
      <div className="max-w-[640px]">
        <p data-reveal="" className="kicker" style={{ "--i": 0 } as React.CSSProperties}>The virtual sports collection</p>
        <h2 data-reveal="" style={{ "--i": 1 } as React.CSSProperties} className="t-silver mt-4 font-display text-[40px] leading-[1] sm:text-[52px] lg:text-[64px]">
          The Action Never <span className="t-gold block italic">Stands Still.</span>
        </h2>
        <p data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="mt-5 text-[15px] leading-7 text-text/80">
          Immersive virtual sports experiences that bring the atmosphere, movement and excitement of sporting competition into a digitally created world.
        </p>
      </div>

      <div data-reveal="" style={{ "--i": 3 } as React.CSSProperties} className="mt-10">
        {/* tabs: a scrolling row on phones */}
        <div role="tablist" aria-label="Choose a sport" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {VIRTUALS.map((v, i) => (
            <button
              key={v.id}
              id={`vs-tab-${v.id}`}
              role="tab"
              aria-selected={i === at}
              aria-controls="vs-panel"
              tabIndex={i === at ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => {
                const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                if (!d) return;
                pick(i + d);
                document.getElementById(`vs-tab-${VIRTUALS[(i + d + VIRTUALS.length) % VIRTUALS.length].id}`)?.focus();
              }}
              className={cn(
                "relative h-11 shrink-0 overflow-hidden rounded-full px-5 text-[12px] font-semibold tracking-[.08em] uppercase transition-colors",
                i === at ? "bg-surface text-gold-hi shadow-[inset_0_0_0_1px_var(--line-gold)]" : "text-muted shadow-[inset_0_0_0_1px_var(--line)] hover:text-text",
              )}
            >
              {v.short}
              {/* how long until auto-advance */}
              {i === at && !held && <span key={at} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left bg-gold motion-safe:animate-[vs-grow_10s_linear]" />}
            </button>
          ))}
        </div>

        <div id="vs-panel" role="tabpanel" aria-labelledby={`vs-tab-${sport.id}`} key={sport.id} className="vs-fade mt-6 grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          <Stream sport={sport} />
          <Odds sport={sport} />
        </div>
      </div>
    </section>
  );
}

function Stream({ sport }: { sport: Virtual }) {
  const [secs, setSecs] = useState(0);
  const [video, setVideo] = useState(Boolean(sport.video));

  useEffect(() => {
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const clock = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-deep shadow-e3 ring-1 ring-line">
      <Ground kind={sport.ground} />
      {/* a missing file fires error and the drawn ground shows through */}
      {video && <video src={sport.video} poster={sport.poster?.src} muted loop playsInline autoPlay preload="metadata" onError={() => setVideo(false)} className="absolute inset-0 size-full object-cover" />}
      <div aria-hidden="true" className="vs-scan pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_50%,transparent_55%,rgb(0_0_0/.6))]" />

      {/* scoreboard */}
      <div className="absolute top-3 left-3 flex max-w-[calc(100%-24px)] items-stretch overflow-hidden rounded-md bg-canvas/80 text-[11px] leading-4 font-semibold tracking-[.06em] uppercase backdrop-blur-sm ring-1 ring-line sm:top-4 sm:left-4">
        <span className="flex shrink-0 items-center gap-1.5 bg-[#b3261e] px-2 py-1.5 text-white">
          <span className="vs-dot size-1.5 rounded-full bg-white" />
          Virtual · Live
        </span>
        <span className="truncate px-2.5 py-1.5 text-text">{sport.fixture}</span>
        <span className="tnum shrink-0 border-l border-line px-2.5 py-1.5 text-gold-hi" aria-label="Match clock">{clock}</span>
      </div>
      <span className="absolute right-3 bottom-3 rounded-md bg-canvas/70 px-2 py-1 text-[11px] font-semibold tracking-[.14em] text-muted uppercase sm:right-4 sm:bottom-4">{sport.status}</span>
    </div>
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

function Odds({ sport }: { sport: Virtual }) {
  // which cell flashes, and which way; never a number
  const [flash, setFlash] = useState<{ n: number; cell: string; up: boolean } | null>(null);

  useEffect(() => {
    if (still()) return;
    const cells = sport.markets.flatMap((m) => m.picks.map((p) => `${m.name}/${p}`));
    const t = setInterval(() => setFlash((f) => ({ n: (f?.n ?? 0) + 1, cell: cells[Math.floor(Math.random() * cells.length)], up: Math.random() > .5 })), 2800);
    return () => clearInterval(t);
  }, [sport]);

  return (
    <div className="flex flex-col rounded-2xl bg-surface/60 p-4 ring-1 ring-line sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-[26px] leading-tight text-text">{sport.name}</h3>
          <p className="mt-1 text-[13px] leading-5 text-muted">{sport.pitch}</p>
        </div>
        <span className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[.14em] text-gold uppercase ring-1 ring-line-gold">Sample</span>
      </div>

      <div className="mt-5 space-y-5">
        {sport.markets.map((m) => (
          <div key={m.name}>
            <p className="text-[11px] font-semibold tracking-[.18em] text-muted uppercase">{m.name}</p>
            <ul className={cn("mt-2 grid gap-2", m.picks.length === 3 ? "grid-cols-3" : m.picks.length > 3 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-2" : "grid-cols-2")}>
              {m.picks.map((p) => {
                const on = flash?.cell === `${m.name}/${p}`;
                return (
                  <li key={on ? `${p}-${flash.n}` : p} className={cn("flex min-h-11 items-center justify-between gap-2 rounded-lg bg-deep/80 px-3 py-2 ring-1 ring-line", on && "vs-flash")}>
                    <span className="min-w-0 truncate text-[12px] text-text/85">{p}</span>
                    <span className="tnum flex shrink-0 items-center gap-1 text-[13px] font-semibold text-gold-hi">
                      {on && <span aria-hidden="true" className={flash.up ? "text-gold" : "text-muted"}>{flash.up ? "▲" : "▼"}</span>}
                      XX
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-auto pt-5 text-[11px] tracking-[.06em] text-muted">Sample — illustrative data only. Read-only demonstration, not a real event.</p>
    </div>
  );
}
