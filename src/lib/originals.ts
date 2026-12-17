import type { StaticImageData } from "next/image";
import plinko2d from "@assets/originals/oryva-original-plinko-2d-v1.webp";
import plinko3d from "@assets/originals/oryva-original-plinko-3d-v1.webp";
import mines2d from "@assets/originals/oryva-original-mines-2d-v1.webp";
import mines3d from "@assets/originals/oryva-original-mines-3d-v1.webp";
import dice2d from "@assets/originals/oryva-original-dice-2d-v1.webp";
import dice3d from "@assets/originals/oryva-original-dice-3d-v1.webp";
import crash2d from "@assets/originals/oryva-original-crash-2d-v1.webp";
import crash3d from "@assets/originals/oryva-original-crash-3d-v1.webp";
import wheel2d from "@assets/originals/oryva-original-wheel-2d-v1.webp";
import wheel3d from "@assets/originals/oryva-original-wheel-3d-v1.webp";
import keno2d from "@assets/originals/oryva-original-keno-2d-v1.webp";
import keno3d from "@assets/originals/oryva-original-keno-3d-v1.webp";
import teenpatti3d from "@assets/originals/oryva-original-teenpatti-3d-v1.webp";

import limbo2d from "@assets/originals/oryva-original-limbo-2d-v1.webp";
import limbo3d from "@assets/originals/oryva-original-limbo-3d-v1.webp";
import tower2d from "@assets/originals/oryva-original-tower-2d-v1.webp";
import tower3d from "@assets/originals/oryva-original-tower-3d-v1.webp";
import blackjack2d from "@assets/originals/oryva-original-blackjack-2d-v1.webp";
import blackjack3d from "@assets/originals/oryva-original-blackjack-3d-v1.webp";
import arrowbow2d from "@assets/originals/oryva-original-arrowbow-2d-v1.webp";
import arrowbow3d from "@assets/originals/oryva-original-arrowbow-3d-v1.webp";
// The Originals (master prompt, section 10). Every game has a 2D and a 3D look (owner: a 2D/3D switch, the 2D
// views play through first, then the 3D ones). `video` takes an 8-second Flow clip per look once one is approved.
export type View = "2d" | "3d";
export type Original = { id: string; name: string; line: string; art: Record<View, StaticImageData>; video?: Partial<Record<View, string>>; only?: View; win?: { at: number; x: string };
  /** /games guide (owner's deck where it covers the game): how a round plays, and one fact */
  how: string; fact: string };

export const ORIGINALS: Original[] = [
  { id: "crash", name: "Crash", line: "A fast-moving experience presented through a futuristic sense of speed and momentum.", art: { "2d": crash2d, "3d": crash3d }, video: { "3d": "/media/oryva-original-crash-3d-v2.mp4" }, win: { at: 3.2, x: "24.50×" } , how: "The multiplier climbs from 1.00×. Cash out before it crashes; wait longer, win more.", fact: "Cash out at any moment" },
  { id: "limbo", name: "Limbo", line: "Set a target multiplier and win if the result lands above it.", art: { "2d": limbo2d, "3d": limbo3d }, how: "Set a target multiplier and win if the result lands above it. One bet, one number, an instant result.", fact: "Up to 1,000,000×" },
  { id: "wheel", name: "Wheel", line: "A gleaming fortune wheel where every spin lands on a new multiplier.", art: { "2d": wheel2d, "3d": wheel3d }, video: { "3d": "/media/oryva-original-wheel-3d-v2.mp4" }, win: { at: 2.5, x: "3.00×" } , how: "Spin the wheel and land on a segment; every colour pays its own multiplier.", fact: "A new multiplier every spin" },
  { id: "keno", name: "Keno", line: "Pick your numbers, watch the draw light them up one by one.", art: { "2d": keno2d, "3d": keno3d }, video: { "3d": "/media/oryva-original-keno-3d-v1.mp4" }, win: { at: 3.0, x: "12.00×" } , how: "Pick up to ten numbers from forty and win on every match the draw brings.", fact: "Up to 10,000×" },
  { id: "mines", name: "Mines", line: "A clean, suspense-driven discovery game built around hidden surprises.", art: { "2d": mines2d, "3d": mines3d }, video: { "3d": "/media/oryva-original-mines-3d-v2.mp4" }, win: { at: 2.4, x: "5.20×" } , how: "Uncover gems on a 5 × 5 grid and dodge the hidden mines. Cash out whenever you like, or let autoplay run.", fact: "Our most played game" },
  { id: "dice", name: "Dice", line: "A timeless dice experience with a refined and minimal visual identity.", art: { "2d": dice2d, "3d": dice3d }, video: { "3d": "/media/oryva-original-dice-3d-v2.mp4" }, win: { at: 2.7, x: "1.98×" } , how: "Set a target and roll over or under it. The lower the chance, the bigger the payout.", fact: "One roll, an instant result" },
  { id: "plinko", name: "Plinko", line: "A familiar drop-and-discover experience reimagined with cinematic precision.", art: { "2d": plinko2d, "3d": plinko3d }, video: { "3d": "/media/oryva-original-plinko-3d-v1.mp4" }, win: { at: 3.5, x: "16.00×" } , how: "A ball bounces through a field of pegs into a prize slot. Players pick the rows and the risk.", fact: "Up to 1,000×" },
  { id: "tower", name: "Tower", line: "Climb floor by floor and cash out before the fall.", art: { "2d": tower2d, "3d": tower3d }, how: "Climb floor by floor, picking the safe tile on each level. Cash out before the fall.", fact: "Up to 4,055×" },
  { id: "blackjack", name: "Blackjack", line: "Beat the dealer to 21 at a classic table with full rules.", art: { "2d": blackjack2d, "3d": blackjack3d }, how: "Beat the dealer to 21 with full rules: double, split and real second stakes.", fact: "99.5% RTP" },
  { id: "arrowbow", name: "Arrow Bow", line: "Aim, release, and win on how close the arrow lands.", art: { "2d": arrowbow2d, "3d": arrowbow3d }, how: "Aim across the field, release, and win on how close the arrow lands.", fact: "Precision archery" },
  // Teen Patti is 3D only (owner): it joins the 3D tour, never the 2D one
  { id: "teenpatti", name: "Teen Patti", line: "Our 3D multiplayer Teen Patti table with a live dealer and the classic three-card game.", art: { "2d": teenpatti3d, "3d": teenpatti3d }, video: { "3d": "/media/oryva-original-teenpatti-3d-v1.mp4" }, only: "3d" , how: "Classic three-card Teen Patti at a real 3D table, with up to 8 players from your site and a live dealer.", fact: "Up to 8 players · live dealer" },
];

// Every other title already live (owner's deck).
export const ALSO_LIVE = "Crash · Dice · Chicken Road · Stairs · Cigarette Road · HiLo · CoinFlip · Balloon · Cappadocia · Wheel · Spheres · Color Predictor · Slots · Diamonds · Scarab Twist · Baccarat · Roulette · Red Dog · Penalty Shootout · Flip · Shells · Rock Paper Scissors · Color Finder · Arrow Hit";
