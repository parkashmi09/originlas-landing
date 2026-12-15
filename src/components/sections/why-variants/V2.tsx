"use client";

import { useRef } from "react";
import { ADVANTAGE, ADVANTAGES } from "@/lib/advantage";
import { Mark } from "../WhyOriginals";

// Rail: tall cards on a scroll-snap track. Touch swipes natively; a mouse can drag it (pointer drag only for mice).
export function WhyV2() {
  const rail = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const by = (dir: number) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth * .8, behavior: "smooth" });

  return (
    <section aria-label="Why original games, rail" className="relative isolate overflow-hidden py-20">
      <div className="flex flex-wrap items-end justify-between gap-6 px-5 md:px-10">
        <div className="max-w-[620px]">
          <p className="kicker">{ADVANTAGE.eyebrow}</p>
          <h2 className="t-silver mt-4 font-display text-[40px] leading-[1.02] sm:text-[56px]">{ADVANTAGE.title} <span className="t-gold block italic">{ADVANTAGE.titleGold}</span></h2>
        </div>
        <div className="hidden gap-3 md:flex">
          {[-1, 1].map((d) => (
            <button key={d} type="button" onClick={() => by(d)} aria-label={d < 0 ? "Previous" : "Next"} className="grid size-12 place-items-center rounded-full text-gold ring-1 ring-line-gold transition-colors hover:bg-gold/10">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5"><path d={d < 0 ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"} /></svg>
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-10">
        <ul
          ref={rail}
          className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-2 active:cursor-grabbing md:scroll-px-10 md:px-10 motion-safe:scroll-smooth"
          onPointerDown={(e) => { if (e.pointerType === "mouse" && rail.current) drag.current = { x: e.clientX, left: rail.current.scrollLeft }; }}
          onPointerMove={(e) => { if (drag.current && rail.current) rail.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x); }}
          onPointerUp={() => (drag.current = null)}
          onPointerLeave={() => (drag.current = null)}
        >
          {ADVANTAGES.map((a, i) => (
            <li key={a.mark} className="relative flex min-h-[420px] w-[78vw] max-w-[320px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl bg-deep p-7 shadow-e2 ring-1 ring-line-gold select-none">
              <span aria-hidden="true" className="font-display text-[120px] leading-none text-transparent italic [-webkit-text-stroke:1px_var(--gold)]">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <Mark k={a.mark} className="size-7 text-gold" />
                <h3 className="mt-5 font-display text-[32px] leading-tight text-text">{a.title}</h3>
                <p className="mt-1 text-[11px] font-medium tracking-[.24em] text-gold uppercase">{a.label}</p>
                <p className="mt-4 text-[14px] leading-6 text-muted">{a.line}</p>
              </div>
            </li>
          ))}
        </ul>
        {/* edge fades */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-[linear-gradient(90deg,var(--canvas),transparent)] md:w-16" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-[linear-gradient(270deg,var(--canvas),transparent)] md:w-16" />
      </div>
    </section>
  );
}
