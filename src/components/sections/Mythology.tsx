"use client";

import { useEffect, useState } from "react";
import { Waiting } from "@/components/Waiting";
import { LazyVideo } from "@/components/LazyVideo";

import Image from "@/components/Img";
import { useGameModal } from "@/components/GameModal";
import { MYTHOLOGY } from "@/lib/mythology";
import { cn } from "@/lib/utils";
import { LiveTag } from "@/components/LiveTag";

/**
 * Section 04, Mythology (owner: cinematic view only). Tales of Ramayan leads full width and tall, the other three cultures
 * sit in a row under it (stacked on phones). Each panel drifts slowly (Ken Burns) and plays its Flow clip when one is set.
 */
export function Mythology() {
  // phones play the tall 9:16 cut of each clip (owner: separate phone videos)
  const [win, setWin] = useState<Record<string, boolean>>({}); // per card: each story has its own winning moment
  const [phone, setPhone] = useState(false);
  useEffect(() => { const q = matchMedia("(max-width: 639px)"); const on = () => setPhone(q.matches); on(); q.addEventListener("change", on); return () => q.removeEventListener("change", on); }, []);
  const modal = useGameModal();
  return (
    <section id="mythology" aria-label="Mythology games" className="relative mx-auto max-w-[1380px] px-5 py-14 md:px-8 md:py-20">

      <div className="grid gap-5 md:grid-cols-3 md:gap-6">
        {MYTHOLOGY.map((m, i) => {
          const lead = i === 0;
          return (
            <article key={m.id} data-reveal="" style={{ "--i": i + 2 } as React.CSSProperties}
              className={cn("group relative isolate overflow-hidden rounded-[28px] bg-deep shadow-e3", lead ? "aspect-video md:col-span-3 md:aspect-[21/9]" : "aspect-[4/5] md:aspect-[4/5] lg:aspect-[3/4]")}>
              <Waiting label="Summoning the legend" />
              <Image placeholder="blur" src={m.art} alt={`${m.name}, ${m.culture}`} sizes={lead ? "(min-width: 1380px) 1320px, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                className="absolute inset-0 -z-10 size-full object-cover motion-safe:animate-[drift-2d_18s_ease-in-out_infinite_alternate]" />
              {m.video && <LazyVideo key={phone ? "p" : "w"} onTimeUpdate={m.winAt ? (e) => { const on = e.currentTarget.currentTime >= m.winAt!; setWin((w) => (w[m.id] === on ? w : { ...w, [m.id]: on })); } : undefined} src={phone && m.videoPhone ? m.videoPhone : m.video} className="absolute inset-0 -z-10 size-full object-cover" />}
              {m.video && <LiveTag />}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(1_8_5/.9))]" />
              {/* Tales of Ramayan: the moment Ravan falls, a big-win burst (owner: "100x mil gaya" type) */}
              {m.winAt && win[m.id] && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center pb-[18%]">
                  {/* a dark pool first so the gold reads on bright scenes (owner: 42× was lost on Anubis), then the gold burst */}
                  <span className="absolute size-[80%] rounded-full bg-[radial-gradient(closest-side,rgb(1_8_5/.78),rgb(1_8_5/.4)_55%,transparent)] motion-safe:animate-[win-burst_1.2s_ease-out_both]" />
                  <span className="absolute size-[46%] rounded-full bg-[radial-gradient(closest-side,rgb(243_230_176/.22),transparent)] motion-safe:animate-[win-burst_1.2s_ease-out_both]" />
                  <span className="relative rounded-[28px] bg-canvas/65 px-7 pt-3 pb-4 text-center shadow-e3 ring-1 ring-line-gold backdrop-blur-md motion-safe:animate-[win-pop_.7s_cubic-bezier(.2,1.6,.4,1)_both] sm:px-10">
                    <span className="t-gold block font-display text-[72px] leading-none font-semibold [filter:drop-shadow(0_2px_0_rgb(1_8_5))_drop-shadow(0_0_14px_rgb(1_8_5/.9))_drop-shadow(0_6px_30px_rgb(0_0_0/.7))] sm:text-[120px] md:text-[150px]">{m.winX ?? "100×"}</span>
                    <span className="mt-1 block text-[12px] font-semibold tracking-[.5em] text-gold-hi sm:text-[16px]">BIG WIN</span>
                  </span>
                </div>
              )}
              <div className={cn("absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4", lead ? "p-6 md:p-10" : "p-5 md:p-6")}>
                <div className="max-w-[520px]">
                  {/* owner: no "Ramayana" eyebrow over "Tales of Ramayan"; the title already says it */}
                  {m.id !== "ram" && <p className="hidden text-[11px] font-semibold tracking-[.24em] text-gold uppercase sm:block">{m.culture}</p>}
                  <h3 className={cn("mt-1 font-display leading-none", lead ? "text-[40px] md:text-[64px]" : "text-[32px] md:text-[36px]")}>{m.name}</h3>
                  <p className="mt-3 hidden text-[14px] leading-6 text-text/80 sm:block">{m.line}</p>
                </div>
                <button type="button" onClick={() => modal.open({ title: m.name, kicker: m.culture, line: m.line, image: m.art, video: m.video })} className="pill pill-line hidden h-11 shrink-0 sm:inline-flex" aria-label={`View ${m.name}`}>View Game</button>
                {/* phones show only the name over the clip (owner); the whole panel opens the game */}
                <button type="button" onClick={() => modal.open({ title: m.name, kicker: m.culture, line: m.line, image: m.art, video: m.video })} className="absolute inset-0 sm:hidden" aria-label={`View ${m.name}`} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
