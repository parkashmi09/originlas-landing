"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bet, Field, Frame, Tabs, still, times } from "./shared";

const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const SUITS = ["♠︎", "♥︎", "♣︎", "♦︎"]; // odd = red suits, drawn rose
type Card = { id: number; r: number; s: number; won?: boolean };
const hi = (r: number) => (14 - r) / 13; // higher or same, ace low (r 1–13)
const lo = (r: number) => r / 13; // lower or same
const STILL = { card: { id: 0, r: 6, s: 1 }, hist: [{ id: -1, r: 11, s: 0, won: true }, { id: -2, r: 3, s: 3, won: true }, { id: -3, r: 9, s: 2, won: false }, { id: -4, r: 2, s: 1, won: true }], guess: "" };

function Face({ c, className }: { c: Card; className?: string }) {
  const tone = c.s % 2 ? "text-(--rose)" : "text-gold";
  return (
    <div className={cn("relative aspect-[5/7] rounded-[8%] bg-[linear-gradient(160deg,var(--elevated),var(--deep))] shadow-[inset_0_0_0_1.5px_var(--line-gold),0_14px_30px_-12px_rgb(0_0_0/.8)]", tone, className)}>
      <span className="absolute top-[6%] left-[9%] text-center leading-[1] font-bold"><span className="block text-[1em]">{RANKS[c.r - 1]}</span><span className="block text-[.8em]">{SUITS[c.s]}</span></span>
      <span className="absolute inset-0 grid place-items-center text-[2.4em]">{SUITS[c.s]}</span>
      <span className="absolute right-[9%] bottom-[6%] rotate-180 text-center leading-[1] font-bold"><span className="block">{RANKS[c.r - 1]}</span><span className="block text-[.8em]">{SUITS[c.s]}</span></span>
    </div>
  );
}

/** Hi-Lo, 2D: a card shows; the higher/lower pick lights up, the next card flips, the old one joins the history row. */
export function HiLoScreen() {
  const [g, setG] = useState<{ card: Card; hist: Card[]; guess: string }>(STILL);

  useEffect(() => {
    if (still()) return;
    let id = 1, later = 0;
    const t = setInterval(() => {
      setG((p) => ({ ...p, guess: hi(p.card.r) >= lo(p.card.r) ? "hi" : "lo" }));
      later = window.setTimeout(() => {
        const next = { id: id++, r: 1 + Math.floor(Math.random() * 13), s: Math.floor(Math.random() * 4) };
        setG((p) => ({ card: next, guess: "", hist: [{ ...p.card, won: p.guess === "hi" ? next.r >= p.card.r : next.r <= p.card.r }, ...p.hist].slice(0, 8) }));
      }, 800);
    }, 2300);
    return () => { clearInterval(t); clearTimeout(later); };
  }, []);

  const { card, hist, guess } = g;
  const btn = (key: string, label: string, p: number, arrow: string) => (
    <div className={cn("w-[24cqw] rounded-xl px-[2cqw] py-[2.4cqmin] text-center transition-[background-color,box-shadow,color] duration-300",
      guess === key ? "bg-gold/20 text-gold-hi shadow-[inset_0_0_0_1.5px_var(--gold)]" : "bg-deep/80 shadow-[inset_0_0_0_1px_var(--line)]")}>
      <p className="text-[clamp(14px,5cqmin,26px)] leading-none">{arrow}</p>
      <p className="mt-[.4em] truncate font-semibold">{label}</p>
      <p className="tnum mt-[.2em] text-[.9em] text-muted">{(p * 100).toFixed(2)} %</p>
      <p className="tnum text-[.9em] text-muted">{times(0.99 / p)}</p>
    </div>
  );

  return (
    <Frame panel={<>
      <Tabs />
      <Field label="Amount" value="XX" />
      <Field label="Total profit" value="XX" />
      <span className="rounded-lg py-[.8em] text-center font-semibold text-muted shadow-[inset_0_0_0_1px_var(--line)]">Skip card</span>
      <Bet className="mt-auto">Bet</Bet>
    </>}>
      {/* past cards */}
      <div className="absolute top-[4cqh] left-[3cqw] flex gap-[1.4cqw] pr-14 text-[clamp(7px,2.4cqmin,13px)]">
        {hist.slice(0, 6).map((c, i) => (
          <div key={c.id} className={cn("relative", i === 0 && c.id >= 0 && "motion-safe:animate-[g-pop_.35s_var(--ease-out)_both]")}>
            <Face c={c} className="w-[3.6em]" />
            <span className={cn("absolute inset-x-[15%] -bottom-[.5em] h-[3px] rounded-full", c.won ? "bg-gold" : "bg-(--rose)")} />
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 top-[22cqh] bottom-[4cqh] flex items-center justify-center gap-[4cqw]">
        {btn("lo", "Lower or same", lo(card.r), "▼︎")}
        <div className="h-full max-h-[70cqh] text-[clamp(16px,9cqmin,52px)]">
          <Face key={card.id} c={card} className="h-full motion-safe:animate-[g-flip_.5s_var(--ease-out)_both]" />
        </div>
        {btn("hi", "Higher or same", hi(card.r), "▲︎")}
      </div>
    </Frame>
  );
}
