import type { StaticImageData } from "next/image";
import heroWeb from "@assets/hero/oryva-hero-portal-web-v1.webp";
import heroPhone from "@assets/hero/oryva-hero-portal-phone-v1.webp";
import ram from "@assets/mythology/oryva-myth-ram-v1.webp";
import cricket from "@assets/virtual/oryva-virtual-cricket-poster-v1.webp";
import limbo from "@assets/originals/oryva-original-limbo-3d-v1.webp";
import mines from "@assets/originals/oryva-original-mines-3d-v1.webp";
import roulette from "@assets/deck/origo-deck-roulette-hall-v1.webp";
import arvr from "@assets/deck/origo-deck-arvr-v1.webp";
import studio from "@assets/deck/origo-deck-brand-studio-v1.webp";
import teenpatti from "@assets/jumboflush/jf-play-game-teenpatti-v2.webp";

// The proposal site's content, shared by the five templates on /proposal (owner: a 6 million project, pick one look).
// Figures are the owner's (the deck and "6 million"); the per-pillar split is the owner's to fill, never invented here.
export const COVER = {
  kicker: "Partnership proposal · 2027",
  title: "A 6 million partnership",
  gold: "for the next generation of iGaming.",
  line: "Original games, a mythology cinematic series, virtual sports and live 3D tables: built, hosted and run by ORIGO, under your brand.",
  value: "6 Million",
  web: heroWeb,
  phone: heroPhone,
};

export const SUMMARY = [
  ["What", "45+ originals in 2D and 3D, four cinematic legends, virtual cricket first, and live 3D Teen Patti with the halls to follow."],
  ["Why", "Originals are the profit engine of the biggest crypto casinos: fast rounds, simple rules, a known edge on every stake."],
  ["How", "One API, four wallet calls, your brand on every game. Live in one day, then the roadmap through 2028."],
] as const;

export type Pillar = { n: string; name: string; line: string; points: string[]; art: StaticImageData };
export const PILLARS: Pillar[] = [
  { n: "01", name: "Originals", line: "45+ fast-round games in 2D and 3D, every one under your RTP control.", points: ["Crash, Limbo, Mines, Plinko, Keno, Dice, Wheel, Tower, Blackjack, Arrow Bow and more", "RTP you set from 90% to 110% per game", "Top win up to 1,000,000× in Limbo"], art: limbo },
  { n: "02", name: "Mythology cinematic series", line: "One hero, five bosses, four legends, every win a cinematic.", points: ["The Ramayana, the Monkey King, Egypt and Japan", "Harder boss, bigger payout, same 97% return", "A loss costs the stake, never the progress"], art: ram },
  { n: "03", name: "Virtual sports", line: "Cricket first, then every sport on the same engine.", points: ["1, 5, 10 and 20-over matches, every ball a market", "Football, horse racing, greyhounds and tennis next", "Certified RNG, every ball replayable by ID"], art: cricket },
  { n: "04", name: "Live 3D casino", line: "Live 3D Teen Patti today; the grand halls and AR/VR next.", points: ["Up to 8 players per table, 5 table levels, a live dealer", "Roulette, Baccarat, Blackjack, Andar Bahar, Dragon Tiger next", "An AR and VR module on the same back end"], art: roulette },
];

export const STATS = [["45+", "original games"], ["65", "currencies, 14 crypto"], ["90–110%", "RTP you control"], ["1 day", "to go live"]] as const;

export const PROVIDE = [
  ["Games", "45+ originals: 2D, live 3D Teen Patti, mythology, cricket"],
  ["Fairness", "certified RNG, provably fair rounds, published RTP and top win"],
  ["Control", "RTP, stake limits, max payout, session limits, per game and currency"],
  ["Branding", "brand studio with drafts, preview and one-click roll back"],
  ["Integration", "four wallet calls, player money stays with you, live in one day"],
  ["Reporting", "by game, day and currency, with nightly reconciliation"],
] as const;

export const ROADMAP = [
  ["Day 1", "Integration live: originals and your branded lobby"],
  ["Q1 2027", "Last Chamber live, 3D Roulette playable"],
  ["Q2 2027", "Mythology: the Ramayana"],
  ["Q3 2027", "Mythology: Egypt"],
  ["Q4 2027", "Mythology: China"],
  ["Q1 2028", "Mythology: Japan"],
  ["Q2 2028", "All four legends, more virtual sports, AR and VR in progress"],
] as const;

// shortcut: the split per pillar is left "To be agreed"; fill it when the owner gives the figures
export const INVESTMENT = { total: "6 Million", rows: PILLARS.map((p) => [p.name, "To be agreed"] as const), note: "Total project value. The split per pillar, payment stages and terms are set together in the agreement." };

export const STEPS = [["Request", "A short call about your platform"], ["Choose", "Games, look and the roadmap order"], ["Connect", "Four wallet calls, tested on staging"], ["Go live", "Your players at our tables, day one"]] as const;

export const ART = { arvr, studio, teenpatti, mines };
