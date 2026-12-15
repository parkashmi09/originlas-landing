"use client";

import "./virtual.css";
import { useEffect, useState } from "react";
import { Phone } from "@/components/sections/virtual/Phone";
import { Feed, still, useClock, useFlash } from "@/components/sections/virtual/shared";
import { SportPicker } from "@/components/sections/virtual/SportPicker";
import { cn } from "@/lib/utils";
import { VIRTUALS, type Virtual } from "@/lib/virtuals";

/**
 * Section 05: four virtual sports behind a tab row, shown either as a phone running the sport (Mobile, default) or as a
 * wide 16:9 "broadcast" with a read-only odds panel (Web). Desktop puts the copy, tabs and the Mobile/Web switch on the
 * left. Odds are always "XX" (section 22); only the up/down marker flashes. Tabs advance every 10s until one is picked.
 */
export function VirtualSports() {
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  const [view, setView] = useState<"mobile" | "web">("mobile");
  const sport = VIRTUALS[at];

  useEffect(() => {
    if (held || still()) return;
    const t = setInterval(() => setAt((i) => (i + 1) % VIRTUALS.length), 10000);
    return () => clearInterval(t);
  }, [held]);

  const pick = (i: number) => {
    setHeld(true);
    setAt((i + VIRTUALS.length) % VIRTUALS.length);
    // owner: on phones and tablets (stacked layout) a picked sport scrolls down to its preview, so it is seen whole
    if (!matchMedia("(max-width: 1023px)").matches) return;
    requestAnimationFrame(() => {
      const el = document.getElementById("vs-panel");
      if (!el) return;
      const top = el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64) - 12;
      const lenis = (window as unknown as { origoLenis?: { scrollTo: (y: number) => void } | null }).origoLenis;
      if (lenis) lenis.scrollTo(top);
      else scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  };

  return (
    <section id="virtual" aria-label="Virtual sports" className="relative mx-auto grid max-w-[1380px] grid-cols-[minmax(0,1fr)] items-start gap-10 px-5 py-14 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-14 lg:py-20">
      <div className="max-w-[640px] lg:sticky lg:top-[calc(var(--header-h)+32px)]">
        <p data-reveal="" className="kicker" style={{ "--i": 0 } as React.CSSProperties}>The virtual sports collection</p>
        <h2 data-reveal="" style={{ "--i": 1 } as React.CSSProperties} className="t-silver mt-4 font-display text-[40px] leading-[1] sm:text-[52px] lg:text-[64px]">
          The Action Never <span className="t-gold block italic">Stands Still.</span>
        </h2>
        <p data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="mt-5 text-[15px] leading-7 text-text/80">
          Immersive virtual sports experiences that bring the atmosphere, movement and excitement of sporting competition into a digitally created world.
        </p>

        <div data-reveal="" style={{ "--i": 3 } as React.CSSProperties} className="mt-8">
          {/* owner: the sports as the Dock (round stills, preview variation 5); the Mobile/Web switch below stays as it was */}
          <SportPicker v={5} noSwitch at={at} pick={pick} view={view} setView={setView} />

          {/* the Mobile / Web switch */}
          <div role="radiogroup" aria-label="View" className="relative mx-auto mt-6 grid w-fit grid-cols-2 rounded-full lg:mx-0 p-1 shadow-[inset_0_0_0_1px_rgb(217_194_126/.35)]">
            <span aria-hidden="true" className={cn("absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full [background:var(--grad-pill)] transition-transform duration-500 ease-[var(--ease-out)]", view === "web" && "translate-x-full")} />
            {(["mobile", "web"] as const).map((v) => (
              <button key={v} type="button" role="radio" aria-checked={view === v} onClick={() => setView(v)}
                className={cn("relative h-11 min-w-[104px] rounded-full px-5 text-[12px] font-semibold tracking-[.16em] uppercase transition-colors duration-300", view === v ? "text-ink" : "text-text/75 hover:text-text")}>
                {v === "mobile" ? "Mobile view" : "Web view"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div id="vs-panel" role="tabpanel" aria-label={sport.name} key={`${sport.id}-${view}`} className="vs-fade min-w-0">
        {view === "mobile" ? <Phone sport={sport} /> : (
          <div className="grid gap-5">
            <Stream sport={sport} />
            <Odds sport={sport} />
          </div>
        )}
      </div>
    </section>
  );
}

function Stream({ sport }: { sport: Virtual }) {
  const clock = useClock();

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-deep shadow-e3 ring-1 ring-line">
      <Feed sport={sport} />

      {/* scoreboard */}
      <div className="absolute top-3 left-3 flex max-w-[calc(100%-24px)] items-stretch overflow-hidden rounded-md bg-canvas/80 text-[11px] leading-4 font-semibold tracking-[.06em] uppercase backdrop-blur-sm ring-1 ring-line sm:top-4 sm:left-4">
        <span className="flex shrink-0 items-center gap-1.5 bg-[#b3261e] px-2 py-1.5 text-white">
          <span className="vs-dot size-1.5 rounded-full bg-white" />
          Live
        </span>
        <span className="truncate px-2.5 py-1.5 text-text">{sport.fixture}</span>
        <span className="tnum shrink-0 border-l border-line px-2.5 py-1.5 text-gold-hi" aria-label="Match clock">{clock}</span>
      </div>
      <span className="absolute right-3 bottom-3 rounded-md bg-canvas/70 px-2 py-1 text-[11px] font-semibold tracking-[.14em] text-muted uppercase sm:right-4 sm:bottom-4">{sport.status}</span>
    </div>
  );
}

function Odds({ sport }: { sport: Virtual }) {
  const flash = useFlash(sport.markets.flatMap((m) => m.picks.map((p) => `${m.name}/${p}`)));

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
            <ul className={cn("mt-2 grid gap-2", m.picks.length === 3 ? "grid-cols-3" : m.picks.length > 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-2")}>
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
