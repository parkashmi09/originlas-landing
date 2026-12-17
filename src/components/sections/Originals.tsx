"use client";

import Image from "@/components/Img";
import { Waiting } from "@/components/Waiting";
import Link from "next/link";
import { LazyVideo } from "@/components/LazyVideo";
import { useEffect, useState } from "react";
import { ORIGINALS, type View } from "@/lib/originals";
import { revealOnStack } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { GAME_SCREENS } from "./games";
import { useGameModal } from "@/components/GameModal";
import { LiveTag } from "@/components/LiveTag";

const STEP = { "2d": 7000, "3d": 4200 }; // ms each game holds the stage; 2D long enough to see a round

/**
 * Section 03, the Originals. A big stage shows one game at a time and moves on by itself: all six in 2D, then all six
 * in 3D, then round again (owner). The 2D/3D switch and the game list take over; the tour resumes after a pause.
 * The 2D view plays the game itself (games/, a demo round loop); the 3D art swings slightly in depth or plays its Flow clip.
 */
export function Originals({ preview }: { preview?: boolean }) {
  const [view, setView] = useState<View>("2d");
  const [at, setAt] = useState(0);
  const [win, setWin] = useState(false);
  const [held, setHeld] = useState(false);
  // games marked `only` sit in one look's tour (Teen Patti is 3D only)
  // home shows two games and links to /games for the rest (owner: one long page lagged, lighter load)
  const list = ORIGINALS.filter((g) => !g.only || g.only === view).slice(0, preview ? 2 : undefined);
  const game = list[Math.min(at, list.length - 1)];
  const modal = useGameModal();

  useEffect(() => {
    if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      if (at < list.length - 1) setAt(at + 1);
      else { setAt(0); setView(view === "2d" ? "3d" : "2d"); }
    }, STEP[view]);
    return () => clearTimeout(t);
  }, [at, view, held, list.length]);

  // a click holds the tour for a while, then it carries on from there
  useEffect(() => {
    if (!held) return;
    const t = setTimeout(() => setHeld(false), 12000);
    return () => clearTimeout(t);
  }, [held, at, view]);

  const pick = (i: number) => { setAt(i); setHeld(true); revealOnStack("originals-stage"); };
  const flip = (v: View) => { setView(v); setAt(0); setHeld(true); };
  const video = game.video?.[view];
  // phones on slow links: a 3D still is fetched only once it has held the stage, not all seven at load
  const shown = `${game.id}-${view}`;
  const [seen, setSeen] = useState<string[]>([]);
  if (!seen.includes(shown)) setSeen([...seen, shown]);
  const Screen = GAME_SCREENS[game.id];

  return (
    <section id="originals" aria-label="The Originals collection" className="relative mx-auto max-w-[1380px] px-5 py-14 md:px-8 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="kicker">The Originals Collection</p>
          <h2 className="t-silver mt-4 font-display text-[40px] leading-[1] md:text-[64px]">Simple to Play.<span className="t-gold block italic">Impossible to Overlook.</span></h2>
          <p className="mt-5 max-w-[520px] text-[15px] leading-7 text-text/80">A collection of distinctive 2D and 3D games that combine intuitive mechanics, memorable visuals and carefully crafted experiences.</p>
        </div>
        {/* the 2D / 3D switch */}
        <div role="radiogroup" aria-label="Look" className="relative grid grid-cols-2 rounded-full p-1 shadow-[inset_0_0_0_1px_rgb(217_194_126/.35)]">
          <span aria-hidden="true" className={cn("absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full [background:var(--grad-pill)] transition-transform duration-500 ease-[var(--ease-out)]", view === "3d" && "translate-x-full")} />
          {(["2d", "3d"] as const).map((v) => (
            <button key={v} type="button" role="radio" aria-checked={view === v} onClick={() => flip(v)}
              className={cn("relative h-11 min-w-[92px] rounded-full px-5 text-[12px] font-semibold tracking-[.16em] uppercase transition-colors duration-300", view === v ? "text-ink" : "text-text/75 hover:text-text")}>
              {v === "2d" ? "2D Games" : "3D Games"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1.55fr_1fr] lg:gap-10">
        {/* the stage */}
        <div id="originals-stage" className="relative isolate aspect-square overflow-hidden sm:aspect-[4/3] rounded-[28px] bg-deep shadow-e3 [perspective:1200px]">
          {view === "3d" && <Waiting label="Dealing the next game" />}
          {ORIGINALS.map((g) => (["2d", "3d"] as const).filter((v) => !g.only || g.only === v).map((v) => {
            const on = g.id === game.id && v === view;
            return (
              <div key={`${g.id}-${v}`} aria-hidden={!on}
                className={cn("absolute inset-0 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)]",
                  on ? "opacity-100 [transform:none]" : v === "3d" ? "opacity-0 [transform:rotateY(-14deg)_scale(1.06)]" : "opacity-0 [transform:translateX(4%)]")}>
                {v === "2d" ? (
                  // the game screen, mounted only while it holds the stage; it ends above the caption
                  on && Screen && <div role="img" aria-label={`${g.name}, 2D game screen, demo`} className="absolute inset-0 [--game-pb:92px] md:[--game-pb:116px]"><Screen /></div>
                ) : on && video ? (
                  <>
                    <LazyVideo key={video} src={video} poster={g.art[v].src} className="size-full object-cover"
                      onTimeUpdate={g.win ? (e) => setWin(e.currentTarget.currentTime >= g.win!.at) : undefined} />
                    <LiveTag />
                    {/* owner: where the round bursts, the win and its multiplier */}
                    {g.win && win && (
                      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[58%] grid place-items-center">
                        <span className="flex items-baseline gap-3 rounded-full bg-canvas/80 px-6 py-2.5 shadow-e3 ring-1 ring-line-gold backdrop-blur-sm motion-safe:animate-[win-pop_.7s_cubic-bezier(.2,1.6,.4,1)_both] sm:px-8 sm:py-3">
                          <span className="text-[11px] font-semibold tracking-[.4em] text-gold-hi sm:text-[13px]">YOU WIN</span>
                          <span className="t-gold font-display text-[30px] leading-none font-semibold sm:text-[44px]">{g.win.x}</span>
                        </span>
                      </div>
                    )}
                  </>
                ) : seen.includes(`${g.id}-${v}`) && (
                  <Image placeholder="blur" src={g.art[v]} alt={on ? `${g.name}, 3D view` : ""} sizes="(min-width: 1024px) 800px, 100vw"
                    className={cn("size-full object-cover", on && "motion-safe:animate-[orbit-3d_8s_ease-in-out_infinite_alternate]")} />
                )}
              </div>
            );
          }))}
          {view === "3d" && <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(1_8_5/.85))]" />}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
            <div>
              <p className="text-[11px] font-semibold tracking-[.24em] text-gold uppercase">{view === "2d" ? "2D" : "3D"} · Original</p>
              <p className="mt-1 font-display text-[34px] leading-none md:text-[48px]">{game.name}</p>
            </div>
            <button type="button" onClick={() => { setHeld(true); modal.open({ title: game.name, kicker: `${view === "2d" ? "2D" : "3D"} · Original`, line: game.line, image: game.art[view], video }); }} className="pill pill-cream h-11 shrink-0">View Game</button>
          </div>
          {/* how long until the stage moves on */}
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-text/10">
            {!held && <span key={`${at}-${view}`} className="block h-full origin-left bg-gold motion-safe:animate-[fill-x_var(--step)_linear_both]" style={{ "--step": `${STEP[view]}ms` } as React.CSSProperties} />}
          </span>
        </div>

        {/* the list */}
        <div>
          <p className="max-w-[420px] text-[15px] leading-7 text-text/80">{game.line}</p>
          <ol className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-2">
            {list.map((g, i) => (
              <li key={g.id}>
                <button type="button" onClick={() => pick(i)} aria-pressed={i === at}
                  className={cn("group relative block w-full overflow-hidden rounded-2xl text-left transition-shadow duration-300",
                    i === at ? "shadow-[inset_0_0_0_1.5px_var(--gold),0_14px_30px_-16px_rgb(217_194_126/.6)]" : "shadow-[inset_0_0_0_1px_rgb(255_255_255/.08)]")}>
                  <Image placeholder="blur" src={g.art[view]} alt="" sizes="(min-width: 1024px) 220px, 45vw" className={cn("aspect-[4/3] w-full object-cover transition-[transform,opacity] duration-700 group-hover:scale-105", i !== at && "opacity-70")} />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[linear-gradient(transparent,rgb(1_8_5/.9))] px-3 pt-6 pb-2.5">
                    <span className="text-[13px] font-semibold">{g.name}</span>
                    <span className="text-[11px] tracking-[.14em] text-gold">{view === "2d" ? "2D" : "3D"}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          {preview && <Link href="/games" className="pill pill-cream mt-4 h-12 w-full">View all games</Link>}
          <a href="#contact" className="pill pill-line mt-8 hidden lg:inline-flex">Explore the Originals</a>
        </div>
      </div>
    </section>
  );
}
