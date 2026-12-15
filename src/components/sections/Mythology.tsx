"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import { useGameModal } from "@/components/GameModal";
import { MYTHOLOGY } from "@/lib/mythology";
import { cn } from "@/lib/utils";

/**
 * Section 04, Mythology (owner: cinematic view only). Tales of Ramayan leads full width and tall, the other three cultures
 * sit in a row under it (stacked on phones). Each panel drifts slowly (Ken Burns) and plays its Flow clip when one is set.
 */
export function Mythology() {
  // phones play the tall 9:16 cut of each clip (owner: separate phone videos)
  const [win, setWin] = useState(false);
  const [phone, setPhone] = useState(false);
  useEffect(() => { const q = matchMedia("(max-width: 639px)"); const on = () => setPhone(q.matches); on(); q.addEventListener("change", on); return () => q.removeEventListener("change", on); }, []);
  const modal = useGameModal();
  return (
    <section id="mythology" aria-label="Mythology games" className="relative mx-auto max-w-[1380px] px-5 py-24 md:px-8 md:py-32">
      <p data-reveal="" className="kicker" style={{ "--i": 0 } as React.CSSProperties}>Mythology Collection</p>
      <h2 data-reveal="" style={{ "--i": 1 } as React.CSSProperties} className="t-silver mt-4 font-display text-[40px] leading-[1] md:text-[64px]">
        Legends, Reimagined. <span className="t-gold block italic">Four worlds. One studio.</span>
      </h2>

      <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
        {MYTHOLOGY.map((m, i) => {
          const lead = i === 0;
          return (
            <article key={m.id} data-reveal="" style={{ "--i": i + 2 } as React.CSSProperties}
              className={cn("group relative isolate overflow-hidden rounded-[28px] bg-deep shadow-e3", lead ? "aspect-video md:col-span-3 md:aspect-[21/9]" : "aspect-[4/5] md:aspect-[4/5] lg:aspect-[3/4]")}>
              <Image src={m.art} alt={`${m.name}, ${m.culture}`} sizes={lead ? "(min-width: 1380px) 1320px, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                className="absolute inset-0 -z-10 size-full object-cover motion-safe:animate-[drift-2d_18s_ease-in-out_infinite_alternate]" />
              {m.video && <video key={phone ? "p" : "w"} onTimeUpdate={m.winAt ? (e) => setWin(e.currentTarget.currentTime >= m.winAt!) : undefined} src={phone && m.videoPhone ? m.videoPhone : m.video} poster={m.art.src} muted loop playsInline autoPlay preload="metadata" className="absolute inset-0 -z-10 size-full object-cover" />}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(1_8_5/.9))]" />
              {/* Tales of Ramayan: the moment Ravan falls, a big-win burst (owner: "100x mil gaya" type) */}
              {m.winAt && win && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
                  <span className="absolute size-[46%] max-h-full rounded-full bg-[radial-gradient(closest-side,rgb(243_230_176/.55),transparent)] motion-safe:animate-[win-burst_1.2s_ease-out_both]" />
                  <span className="relative text-center motion-safe:animate-[win-pop_.7s_cubic-bezier(.2,1.6,.4,1)_both]">
                    <span className="t-gold block font-display text-[64px] leading-none font-semibold drop-shadow-[0_6px_30px_rgb(0_0_0/.6)] sm:text-[120px] md:text-[150px]">100×</span>
                    <span className="mt-1 block text-[12px] font-semibold tracking-[.5em] text-gold-hi sm:text-[16px]">BIG WIN</span>
                  </span>
                </div>
              )}
              <div className={cn("absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4", lead ? "p-6 md:p-10" : "p-5 md:p-6")}>
                <div className="max-w-[520px]">
                  <p className="hidden text-[11px] font-semibold tracking-[.24em] text-gold uppercase sm:block">{m.culture}</p>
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
