"use client";

import { cn } from "@/lib/utils";
import Image from "@/components/Img";
import { VIRTUALS } from "@/lib/virtuals";

export type View = "mobile" | "web";
type P = { v: 1 | 2 | 3 | 4 | 5; at: number; pick: (i: number) => void; view: View; setView: (v: View) => void; noSwitch?: boolean };

/**
 * The sport tabs and the Mobile/Web switch for the Virtual Sports section. Owner: on phones the old row ran off the
 * screen and sat left; five centred designs are on /preview/sports and `v` picks one.
 */
export function SportPicker({ v, at, pick, view, setView, noSwitch }: P) {
  const tabs = (render: (s: (typeof VIRTUALS)[number], i: number, on: boolean) => React.ReactNode, className: string) => (
    <div role="tablist" aria-label="Choose a sport" className={className}>
      {VIRTUALS.map((s, i) => render(s, i, i === at))}
    </div>
  );
  const tab = (i: number, on: boolean, className: string, children?: React.ReactNode) => (
    <button key={VIRTUALS[i].id} type="button" role="tab" aria-selected={on} onClick={() => pick(i)} className={className}>{children}</button>
  );

  // the view switch, in a small icon form (1-3, 5) or the text form (4)
  const icons = (
    <div role="radiogroup" aria-label="View" className="mx-auto mt-5 flex w-fit items-center gap-1 rounded-full bg-canvas/60 p-1 ring-1 ring-line">
      {(["mobile", "web"] as const).map((k) => (
        <button key={k} type="button" role="radio" aria-checked={view === k} onClick={() => setView(k)}
          className={cn("flex h-10 items-center gap-2 rounded-full px-4 text-[11px] font-semibold tracking-[.14em] uppercase transition-colors", view === k ? "bg-surface text-gold-hi ring-1 ring-line-gold" : "text-muted hover:text-text")}>
          {k === "mobile"
            ? <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></svg>
            : <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2.5" y="4" width="19" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></svg>}
          {k === "mobile" ? "Mobile" : "Web"}
        </button>
      ))}
    </div>
  );

  if (v === 1) // 1 · Underline tabs: text only, four across, a gold bar under the chosen one
    return (
      <div className="text-center">
        {tabs((s, i, on) => tab(i, on, cn("relative pb-3 text-[11px] font-semibold tracking-[.12em] uppercase transition-colors sm:text-[12px]", on ? "text-gold-hi" : "text-muted hover:text-text"),
          <>{s.short}<span aria-hidden="true" className={cn("absolute inset-x-1 bottom-0 h-0.5 origin-center rounded-full bg-gold transition-transform duration-300", on ? "scale-x-100" : "scale-x-0")} /></>),
          "grid grid-cols-4 border-b border-line")}
        {icons}
      </div>
    );
  if (v === 2) // 2 · Picture tiles: a 2×2 of live stills from each sport's video
    return (
      <div>
        {tabs((s, i, on) => tab(i, on, cn("group relative aspect-[16/9] overflow-hidden rounded-2xl text-left ring-1 transition", on ? "ring-2 ring-gold" : "opacity-70 ring-line hover:opacity-100"),
          <>
            {s.poster && <Image placeholder="blur" src={s.poster} alt="" sizes="(min-width: 640px) 300px, 45vw" className="absolute inset-0 size-full object-cover" />}
            <span className="absolute inset-0 bg-[linear-gradient(transparent_35%,rgb(1_8_5/.85))]" />
            <span className={cn("absolute bottom-2 left-3 text-[12px] font-semibold tracking-[.08em] uppercase", on ? "text-gold-hi" : "text-text")}>{s.short}</span>
          </>),
          "grid grid-cols-2 gap-2.5")}
        {icons}
      </div>
    );
  if (v === 3) // 3 · Segmented bar: one control across the width, a gold pill slides under the chosen sport
    return (
      <div>
        <div className="relative">
          <span aria-hidden="true" className="absolute inset-y-1 left-1 w-[calc(25%-2px)] rounded-full [background:var(--grad-pill)] transition-transform duration-500 ease-[var(--ease-out)]" style={{ transform: `translateX(${at * 100}%)` }} />
          {tabs((s, i, on) => tab(i, on, cn("relative z-10 h-11 rounded-full px-1 text-[10px] leading-tight font-semibold tracking-[.06em] uppercase transition-colors sm:text-[11px]", on ? "text-ink" : "text-text/75"), s.short), "relative grid grid-cols-4 rounded-full p-1 ring-1 ring-line-gold")}
        </div>
        {icons}
      </div>
    );
  if (v === 4) { // 4 · Carousel: the sport's name large in the middle, arrows either side, dots below
    const s = VIRTUALS[at];
    return (
      <div className="text-center">
        <div className="flex items-center justify-between gap-3">
          <button type="button" aria-label="Previous sport" onClick={() => pick(at - 1)} className="grid size-11 place-items-center rounded-full text-gold ring-1 ring-line-gold">‹</button>
          <p key={s.id} aria-live="polite" className="t-gold font-display text-[34px] leading-none italic motion-safe:animate-[fade-down_.4s_ease-out]">{s.short}</p>
          <button type="button" aria-label="Next sport" onClick={() => pick(at + 1)} className="grid size-11 place-items-center rounded-full text-gold ring-1 ring-line-gold">›</button>
        </div>
        {tabs((t, i, on) => tab(i, on, cn("h-1.5 rounded-full transition-all", on ? "w-6 bg-gold" : "w-1.5 bg-text/30"), <span className="sr-only">{t.short}</span>), "mt-4 flex items-center justify-center gap-2")}
        <div role="radiogroup" aria-label="View" className="mx-auto mt-6 flex w-fit gap-6 text-[11px] font-semibold tracking-[.2em] uppercase">
          {(["mobile", "web"] as const).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={view === k} onClick={() => setView(k)} className={cn("pb-1.5", view === k ? "border-b border-gold text-gold-hi" : "text-muted")}>{k === "mobile" ? "Mobile view" : "Web view"}</button>
          ))}
        </div>
      </div>
    );
  }
  // 5 · Dock: four round stills with the name under each, like an app dock
  return (
    <div>
      {tabs((s, i, on) => tab(i, on, "flex flex-col items-center gap-2",
        <>
          <span className={cn("relative size-16 overflow-hidden rounded-full ring-2 transition", on ? "scale-105 ring-gold shadow-[0_0_24px_rgb(243_230_176/.3)]" : "opacity-60 ring-line")}>
            {s.poster && <Image placeholder="blur" src={s.poster} alt="" sizes="64px" className="size-full object-cover" />}
          </span>
          <span className={cn("text-[10px] font-semibold tracking-[.1em] uppercase", on ? "text-gold-hi" : "text-muted")}>{s.short}</span>
        </>),
        "grid grid-cols-4 justify-items-center gap-1")}
      {!noSwitch && icons}
    </div>
  );
}
