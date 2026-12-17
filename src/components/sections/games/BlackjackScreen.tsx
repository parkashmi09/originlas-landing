"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bet, Choice, Field, Frame, Tabs, still } from "./shared";

type Card = { r: string; s: string };
const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const SUITS = ["♠", "♥", "♦", "♣"];
const card = (): Card => ({ r: RANKS[Math.floor(Math.random() * 13)], s: SUITS[Math.floor(Math.random() * 4)] });
/** Best hand total, aces counting 11 while that stays at or under 21. */
export const total = (h: Card[]) => {
  let t = 0, aces = 0;
  for (const c of h) { t += c.r === "A" ? 11 : /[JQK]/.test(c.r) ? 10 : Number(c.r); if (c.r === "A") aces++; }
  while (t > 21 && aces--) t -= 10;
  return t;
};
type Deal = { you: Card[]; dealer: Card[]; hide: boolean; end: string };

/** Every state of one round, in order: deal, the player hits to 17, the dealer shows and draws to 17, then the result. */
function round(): Deal[] {
  const you = [card(), card()], dealer = [card(), card()], out: Deal[] = [];
  const snap = (hide: boolean, end = "") => out.push({ you: [...you], dealer: [...dealer], hide, end });
  snap(true);
  while (total(you) < 17) { you.push(card()); snap(true); }
  const y = total(you);
  if (y <= 21) { snap(false); while (total(dealer) < 17) { dealer.push(card()); snap(false); } }
  const d = total(dealer);
  snap(false, y > 21 ? "Bust" : y === 21 && you.length === 2 ? "Blackjack" : d > 21 || y > d ? "Win" : y === d ? "Push" : "Dealer wins");
  return out;
}

function Hand({ label, cards, hide }: { label: string; cards: Card[]; hide?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-[1.6cqh]">
      <div className="flex">
        {cards.map((c, i) => {
          const back = hide && i === 1;
          return (
            <span key={i} style={{ marginLeft: i ? "-3.2cqmin" : 0 }}
              className={cn("relative grid h-[22cqmin] w-[15.5cqmin] min-w-9 place-items-center rounded-[1.6cqmin] font-bold shadow-[0_6px_16px_rgb(0_0_0/.5)] motion-safe:animate-[fade-down_300ms_ease-out_both]",
                back ? "bg-[repeating-linear-gradient(45deg,var(--emerald)_0_4px,var(--deep)_4px_8px)] shadow-[inset_0_0_0_2px_var(--gold)]" : "bg-text text-ink")}>
              {!back && <><span className={cn("absolute top-[.4em] left-[.5em] text-[clamp(10px,4cqmin,22px)] leading-none", /[♥♦]/.test(c.s) && "text-[#b4232c]")}>{c.r}</span>
                <span className={cn("text-[clamp(14px,7cqmin,40px)]", /[♥♦]/.test(c.s) && "text-[#b4232c]")}>{c.s}</span></>}
            </span>
          );
        })}
      </div>
      <p className="tnum text-[1em] text-muted">{label} · <span className="font-semibold text-text">{hide ? total(cards.slice(0, 1)) : total(cards)}</span></p>
    </div>
  );
}

/** Blackjack, 2D: a round deals itself card by card, the dealer reveals, the result shows, then a new round. */
export function BlackjackScreen() {
  const [steps, setSteps] = useState<Deal[]>([{ you: [{ r: "A", s: "♠" }, { r: "K", s: "♥" }], dealer: [{ r: "9", s: "♣" }, { r: "7", s: "♦" }], hide: false, end: "Blackjack" }]);
  const [at, setAt] = useState(0);
  const d = steps[Math.min(at, steps.length - 1)];

  useEffect(() => {
    if (still()) return;
    const t = setInterval(() => setAt((a) => {
      if (a < steps.length + 2) return a + 1; // hold the result for a few beats
      setSteps(round());
      return 0;
    }), 700);
    return () => clearInterval(t);
  }, [steps]);

  const good = /Blackjack|Win/.test(d.end);
  return (
    <Frame panel={<>
      <Tabs />
      <Field label="Amount" value="XX" />
      <Choice label="Action" options={["Hit", "Stand", "Double"]} on={d.end ? 1 : 0} />
      <Field label="Return" value="99.5 %" />
      <Bet className="mt-auto">Deal</Bet>
    </>}>
      <div className="absolute inset-0 flex flex-col items-center justify-between py-[5cqh]">
        <Hand label="Dealer" cards={d.dealer} hide={d.hide} />
        <p className={cn("h-[1.4em] font-display text-[clamp(16px,7cqmin,40px)] leading-none transition-opacity", d.end ? "opacity-100" : "opacity-0", good ? "t-gold" : d.end === "Push" ? "text-text" : "text-(--rose)")}>{d.end}</p>
        <Hand label="You" cards={d.you} />
      </div>
    </Frame>
  );
}
