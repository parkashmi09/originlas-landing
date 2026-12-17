"use client";

import "./teenpatti.css";
import Image from "@/components/Img";
import { useEffect, useState } from "react";
import { useGameModal } from "@/components/GameModal";
import { cn } from "@/lib/utils";
import { WHATSAPP_URL } from "@/lib/whatsapp";
import teenpatti from "@assets/jumboflush/jf-play-game-teenpatti-v2.webp";
import zhandu from "@assets/jumboflush/jf-play-game-zhandu-v2.webp";
import flipper from "@assets/jumboflush/jf-play-game-flipper-v2.webp";
import variation from "@assets/jumboflush/jf-play-game-variation-v2.webp";

// each game's glow colour (rgb channels): the burst as it turns in and the soft light under the art
const GAMES = [
  { id: "teenpatti", name: "Teen Patti", line: "The classic Indian three-card game, played the way millions know it.", art: teenpatti, hue: "16 185 129" },
  { id: "zhandu", name: "Zhandu", line: "Three hidden jokers that change every round.", art: zhandu, hue: "234 88 52" },
  { id: "flipper", name: "Flipper", line: "Four jokers on the table, and they flip every time a player folds.", art: flipper, hue: "59 110 246" },
  { id: "variation", name: "Variation", line: "Teen Patti, Zhandu and Flipper at one table, switching every round.", art: variation, hue: "160 90 230" },
];

/**
 * Section 06, Teen Patti: the studio's four 3D multiplayer tables as one stage instead of boxed cards (owner): a big
 * numbered list of names, and the chosen game's art large and frameless, its edges fading into the page. Choosing a game
 * swings the new art in from a 3D turn; the stage moves on by itself until the visitor points at it or picks one. Phones
 * show the stage above the names as a 2x2 grid of tabs. The art or the pill opens the game modal. No brand name (owner).
 */
export function JumboFlush() {
  const modal = useGameModal();
  // `prev` is the art turning away while `at` turns in
  const [{ at, prev }, setPair] = useState<{ at: number; prev: number | null }>({ at: 0, prev: null });
  const setAt = (next: (a: number) => number) => setPair((p) => { const n = next(p.at); return n === p.at ? p : { at: n, prev: p.at }; });
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAt((a) => (a + 1) % GAMES.length), 5200);
    return () => clearInterval(t);
  }, [held]);

  const pick = (i: number) => { setAt(() => i); setHeld(true); };
  const g = GAMES[at];
  const open = () => modal.open({ title: g.name, kicker: "Teen Patti · 3D multiplayer", line: g.line, image: g.art });

  return (
    <section id="teenpatti" aria-label="Teen Patti games" className="relative mx-auto max-w-[1380px] px-5 py-14 md:px-8 md:py-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p data-reveal="" className="kicker" style={{ "--i": 0 } as React.CSSProperties}>Teen Patti Collection</p>
          <h2 data-reveal="" style={{ "--i": 1 } as React.CSSProperties} className="t-silver mt-4 font-display text-[40px] leading-[1] md:text-[64px]">
            Our Teen Patti Tables. <span className="t-gold block italic">3D and multiplayer.</span>
          </h2>
        </div>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="pill pill-cream">Book a Demo</a>
      </div>

      <div data-reveal="" style={{ "--i": 2 } as React.CSSProperties} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}
        className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-6">
        {/* the stage */}
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[680px] [perspective:1400px] lg:order-last">
          <div aria-hidden="true" style={{ "--hue": g.hue } as React.CSSProperties}
            className="absolute inset-x-[14%] bottom-[2%] h-[18%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(var(--hue)/.35),transparent)] blur-2xl" />
          {/* the number sits behind the art */}
          <span aria-hidden="true" className="absolute top-[2%] right-[2%] font-display text-[96px] leading-none text-gold/15 lg:text-[140px]">0{at + 1}</span>
          {/* a burst of the incoming game's colour as it turns in */}
          <span key={at} aria-hidden="true" style={{ "--hue": g.hue } as React.CSSProperties}
            className="absolute inset-[12%_18%] rounded-full bg-[radial-gradient(closest-side,rgb(var(--hue)/.85),transparent)] opacity-0 blur-2xl motion-safe:animate-[flip-burst_1s_ease-out_.35s]" />
          {GAMES.map((x, i) => (
            <Image key={x.id} placeholder="blur" src={x.art} alt={i === at ? `${x.name} table` : ""} aria-hidden={i !== at}
              sizes="(min-width: 1024px) 680px, 92vw"
              className={cn("absolute inset-0 size-full object-cover mix-blend-screen [mask-image:radial-gradient(closest-side,#000_62%,transparent)]",
                "transition-[opacity,transform] motion-reduce:transition-opacity motion-reduce:delay-0 motion-reduce:duration-500",
                // the art in turns from edge-on once the old one has turned away; the rest wait edge-on, unseen
                i === at ? "opacity-100 [transform:none] delay-[420ms] duration-[800ms] ease-[cubic-bezier(.16,1,.3,1)]"
                  : i === prev ? "pointer-events-none opacity-0 duration-[420ms] ease-[cubic-bezier(.5,0,.75,0)] motion-safe:[transform:rotateY(90deg)_scale(.92)]"
                  : "pointer-events-none opacity-0 duration-0 motion-safe:[transform:rotateY(-90deg)_scale(.92)]")} />
          ))}
          <button type="button" onClick={open} className="absolute inset-0 z-10 cursor-pointer rounded-[32px]"><span className="sr-only">View {g.name}</span></button>
        </div>

        {/* the names */}
        <div className="flex min-w-0 flex-col gap-3">
          <ol role="tablist" aria-label="Teen Patti games" className="grid grid-cols-2 gap-x-4 lg:flex lg:flex-col lg:gap-0">
            {GAMES.map((x, i) => {
              const on = i === at;
              return (
                <li key={x.id} className="min-w-0 lg:border-t lg:border-text/[.1] lg:last:border-b">
                  <button type="button" role="tab" aria-selected={on} onClick={() => pick(i)} onFocus={() => pick(i)}
                    className="group flex w-full items-baseline gap-3 py-3 text-left lg:gap-5 lg:py-6">
                    <span className={cn("text-[12px] tracking-[.2em] transition-colors", on ? "text-gold" : "text-muted")}>0{i + 1}</span>
                    <span className="flex-1">
                      <span className={cn("block font-display text-[26px] leading-none whitespace-nowrap transition-[color,transform] duration-500 ease-[var(--ease-out)] lg:text-[46px]",
                        on ? "t-silver lg:translate-x-2" : "text-text/55 group-hover:text-text/80 lg:text-text/40")}>{x.name}</span>
                      {/* the line and tags open under the chosen game (desktop) */}
                      <span className={cn("hidden transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out)] lg:grid",
                        on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                        <span className="overflow-hidden">
                          <span className="block max-w-[44ch] pt-3 pl-2 text-[14px] leading-6 text-muted">{x.line}</span>
                          <span className="flex gap-4 pt-3 pl-2 text-[11px] tracking-[.18em] text-gold uppercase"><span>3D</span><span aria-hidden="true">·</span><span>Multiplayer</span></span>
                        </span>
                      </span>
                    </span>
                    {/* how long until the stage moves on */}
                    <span aria-hidden="true" className="relative hidden h-px w-16 self-center overflow-hidden bg-text/[.1] lg:block">
                      {on && !held && <span key={at} className="absolute inset-0 origin-left bg-gold motion-safe:animate-[fill-x_5200ms_linear]" />}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
          {/* phones: the chosen game's line under the tabs */}
          <p className="text-[15px] leading-6 text-text/85 lg:hidden">{g.line}</p>
          <button type="button" onClick={open} className="pill pill-cream mt-3 self-start lg:mt-6 lg:ml-11">Play {g.name}</button>
        </div>
      </div>
    </section>
  );
}
