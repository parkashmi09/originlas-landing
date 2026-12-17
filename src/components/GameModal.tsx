"use client";

import Image from "@/components/Img";
import type { StaticImageData } from "next/image";
import { LazyVideo } from "@/components/LazyVideo";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { LiveTag } from "@/components/LiveTag";
import { WHATSAPP_URL } from "@/lib/whatsapp";

export type GameView = { title: string; kicker: string; line: string; image?: StaticImageData; video?: string; perks?: string[] };

const PERKS = ["Configurable RTP · Sample", "One API integration", "Desktop and mobile"];
const Ctx = createContext<{ open: (g: GameView) => void }>({ open: () => {} });
export const useGameModal = () => useContext(Ctx);

/** Holds the one game modal for the page; any section opens it with useGameModal().open(...). */
export function GameModalProvider({ children }: { children: React.ReactNode }) {
  const [game, setGame] = useState<GameView | null>(null);
  return (
    <Ctx.Provider value={{ open: setGame }}>
      {children}
      {game && <GameModal game={game} onClose={() => setGame(null)} />}
    </Ctx.Provider>
  );
}

/**
 * A game's preview (owner: View Game was jumping to an empty #contact). Native <dialog>: Esc closes and focus stays
 * inside; a click on the backdrop closes too. The page behind stops scrolling while it is open.
 */
export function GameModal({ game, onClose }: { game: GameView; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = ""; };
  }, []);

  return (
    <dialog ref={ref} data-lenis-prevent="" aria-labelledby="game-modal-title" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[calc(100svh-32px)] w-[min(960px,calc(100vw-24px))] overflow-hidden rounded-[28px] bg-deep p-0 text-text shadow-e3 backdrop:bg-[rgb(1_8_5/.8)] backdrop:backdrop-blur-sm motion-safe:animate-[fade-down_.3s_ease-out]">
      <div data-lenis-prevent="" className="max-h-[calc(100svh-32px)] overflow-y-auto overscroll-contain">
        <div className="relative aspect-video bg-surface">
          {game.video ? (
            <><LazyVideo src={game.video} poster={game.image?.src} className="size-full object-cover" /><LiveTag /></>
          ) : game.image ? (
            <Image placeholder="blur" src={game.image} alt={`${game.title}, preview`} sizes="(min-width: 960px) 960px, 100vw" className="size-full object-cover" />
          ) : null}
        </div>
        <div className="p-6 md:p-10">
          <p className="kicker">{game.kicker}</p>
          <h2 id="game-modal-title" className="t-silver mt-3 font-display text-[36px] leading-none md:text-[52px]">{game.title}</h2>
          <p className="mt-4 max-w-[560px] text-[15px] leading-7 text-text/80">{game.line}</p>
          <p className="mt-6 text-[12px] font-semibold tracking-[.16em] text-gold uppercase">What operators get</p>
          <ul className="mt-3 grid gap-2 text-[14px] text-text/85">
            {(game.perks ?? PERKS).map((p) => <li key={p} className="flex gap-3"><span aria-hidden="true" className="text-gold">·</span>{p}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            {/* SmoothScroll picks the #contact click up a frame later, once the dialog has released the page */}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={onClose} className="pill pill-cream">Book a Demo</a>
            <button type="button" autoFocus onClick={onClose} className="pill pill-line">Close</button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
