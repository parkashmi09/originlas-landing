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

// The six Originals (master prompt, section 10). Every game has a 2D and a 3D look (owner: a 2D/3D switch, the 2D
// views play through first, then the 3D ones). `video` takes an 8-second Flow clip per look once one is approved.
export type View = "2d" | "3d";
export type Original = { id: string; name: string; line: string; art: Record<View, StaticImageData>; video?: Partial<Record<View, string>>; only?: View; win?: { at: number; x: string } };

export const ORIGINALS: Original[] = [
  { id: "crash", name: "Crash", line: "A fast-moving experience presented through a futuristic sense of speed and momentum.", art: { "2d": crash2d, "3d": crash3d }, video: { "3d": "/media/oryva-original-crash-3d-v2.mp4" }, win: { at: 3.2, x: "24.50×" } },
  { id: "wheel", name: "Wheel", line: "A gleaming fortune wheel where every spin lands on a new multiplier.", art: { "2d": wheel2d, "3d": wheel3d }, video: { "3d": "/media/oryva-original-wheel-3d-v2.mp4" }, win: { at: 2.5, x: "3.00×" } },
  { id: "keno", name: "Keno", line: "Pick your numbers, watch the draw light them up one by one.", art: { "2d": keno2d, "3d": keno3d }, video: { "3d": "/media/oryva-original-keno-3d-v1.mp4" }, win: { at: 3.0, x: "12.00×" } },
  { id: "mines", name: "Mines", line: "A clean, suspense-driven discovery game built around hidden surprises.", art: { "2d": mines2d, "3d": mines3d }, video: { "3d": "/media/oryva-original-mines-3d-v2.mp4" }, win: { at: 2.4, x: "5.20×" } },
  { id: "dice", name: "Dice", line: "A timeless dice experience with a refined and minimal visual identity.", art: { "2d": dice2d, "3d": dice3d }, video: { "3d": "/media/oryva-original-dice-3d-v2.mp4" }, win: { at: 2.7, x: "1.98×" } },
  { id: "plinko", name: "Plinko", line: "A familiar drop-and-discover experience reimagined with cinematic precision.", art: { "2d": plinko2d, "3d": plinko3d }, video: { "3d": "/media/oryva-original-plinko-3d-v1.mp4" }, win: { at: 3.5, x: "16.00×" } },
  // Teen Patti is 3D only (owner): it joins the 3D tour, never the 2D one
  { id: "teenpatti", name: "Teen Patti", line: "Our 3D multiplayer Teen Patti table with a live dealer and the classic three-card game.", art: { "2d": teenpatti3d, "3d": teenpatti3d }, video: { "3d": "/media/oryva-original-teenpatti-3d-v1.mp4" }, only: "3d" },
];
