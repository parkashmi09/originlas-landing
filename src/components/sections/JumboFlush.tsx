"use client";

import Image from "next/image";
import { useGameModal } from "@/components/GameModal";
import teenpatti from "@assets/jumboflush/jf-play-game-teenpatti-v2.webp";
import zhandu from "@assets/jumboflush/jf-play-game-zhandu-v2.webp";
import flipper from "@assets/jumboflush/jf-play-game-flipper-v2.webp";
import variation from "@assets/jumboflush/jf-play-game-variation-v2.webp";

// each game's card glows in its own colour; the soft radial behind the art repeats it
const GAMES = [
  { id: "teenpatti", name: "Teen Patti", line: "The classic Indian three-card game, played the way millions know it.", art: teenpatti, glow: "rgb(16 185 129 / .38)" },
  { id: "zhandu", name: "Zhandu", line: "Three hidden jokers that change every round.", art: zhandu, glow: "rgb(234 88 52 / .38)" },
  { id: "flipper", name: "Flipper", line: "Four jokers on the table, and they flip every time a player folds.", art: flipper, glow: "rgb(59 110 246 / .38)" },
  { id: "variation", name: "Variation", line: "Teen Patti, Zhandu and Flipper at one table, switching every round.", art: variation, glow: "rgb(160 90 230 / .38)" },
];

/**
 * Section 06, Teen Patti: the studio's four 3D multiplayer Teen Patti tables as tall cards (2x2 on phones), each over
 * its game's glow. No brand name and no link out (owner).
 */
export function JumboFlush() {
  const modal = useGameModal();
  return (
    <section id="teenpatti" aria-label="Teen Patti games" className="relative mx-auto max-w-[1380px] px-5 py-24 md:px-8 md:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p data-reveal="" className="kicker" style={{ "--i": 0 } as React.CSSProperties}>Teen Patti Collection</p>
          <h2 data-reveal="" style={{ "--i": 1 } as React.CSSProperties} className="t-silver mt-4 font-display text-[40px] leading-[1] md:text-[64px]">
            Our Teen Patti Tables. <span className="t-gold block italic">3D, multiplayer, up to eight seats.</span>
          </h2>
        </div>
        <a href="#contact" className="pill pill-cream">Book a Demo</a>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
        {GAMES.map((g, i) => (
          <li key={g.id} data-reveal="" style={{ "--i": i + 2 } as React.CSSProperties}
            className="group flex flex-col overflow-hidden rounded-[24px] bg-deep shadow-[inset_0_0_0_1px_rgb(255_255_255/.08)] transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-2">
            <button type="button" onClick={() => modal.open({ title: g.name, kicker: "Teen Patti · 3D multiplayer", line: g.line, image: g.art })}
              aria-label={`View ${g.name}`} className="flex flex-1 flex-col text-left">
            <div className="relative aspect-[3/4] w-full" style={{ background: `radial-gradient(60% 50% at 50% 45%, ${g.glow}, transparent 70%)` }}>
              <Image src={g.art} alt={`${g.name} table card`} sizes="(min-width: 1024px) 320px, 50vw"
                className="absolute inset-0 size-full object-contain mix-blend-screen transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="px-4 pb-5 md:px-5">
              <span className="block font-display text-[26px] leading-none md:text-[32px]">{g.name}</span>
              <span className="mt-2 block text-[13px] leading-6 text-text/75">{g.line}</span>
            </div>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
