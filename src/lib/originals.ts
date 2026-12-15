import type { StaticImageData } from "next/image";
import plinko2d from "@assets/originals/oryva-original-plinko-2d-v1.webp";
import plinko3d from "@assets/originals/oryva-original-plinko-3d-v1.webp";
import mines2d from "@assets/originals/oryva-original-mines-2d-v1.webp";
import mines3d from "@assets/originals/oryva-original-mines-3d-v1.webp";
import dice2d from "@assets/originals/oryva-original-dice-2d-v1.webp";
import dice3d from "@assets/originals/oryva-original-dice-3d-v1.webp";
import crash2d from "@assets/originals/oryva-original-crash-2d-v1.webp";
import crash3d from "@assets/originals/oryva-original-crash-3d-v1.webp";
import tower2d from "@assets/originals/oryva-original-tower-2d-v1.webp";
import tower3d from "@assets/originals/oryva-original-tower-3d-v1.webp";
import hilo2d from "@assets/originals/oryva-original-hilo-2d-v1.webp";
import hilo3d from "@assets/originals/oryva-original-hilo-3d-v1.webp";

// The six Originals (master prompt, section 10). Every game has a 2D and a 3D look (owner: a 2D/3D switch, the 2D
// views play through first, then the 3D ones). `video` takes an 8-second Flow clip per look once one is approved.
export type View = "2d" | "3d";
export type Original = { id: string; name: string; line: string; art: Record<View, StaticImageData>; video?: Partial<Record<View, string>> };

export const ORIGINALS: Original[] = [
  { id: "plinko", name: "Plinko", line: "A familiar drop-and-discover experience reimagined with cinematic precision.", art: { "2d": plinko2d, "3d": plinko3d }, video: { "3d": "/media/oryva-original-plinko-3d-v1.mp4" } },
  { id: "mines", name: "Mines", line: "A clean, suspense-driven discovery game built around hidden surprises.", art: { "2d": mines2d, "3d": mines3d }, video: { "3d": "/media/oryva-original-mines-3d-v1.mp4" } },
  { id: "dice", name: "Dice", line: "A timeless dice experience with a refined and minimal visual identity.", art: { "2d": dice2d, "3d": dice3d }, video: { "3d": "/media/oryva-original-dice-3d-v1.mp4" } },
  { id: "crash", name: "Crash", line: "A fast-moving experience presented through a futuristic sense of speed and momentum.", art: { "2d": crash2d, "3d": crash3d }, video: { "3d": "/media/oryva-original-crash-3d-v1.mp4" } },
  { id: "tower", name: "Tower", line: "A vertical journey through increasingly dramatic levels of discovery.", art: { "2d": tower2d, "3d": tower3d }, video: { "3d": "/media/oryva-original-tower-3d-v1.mp4" } },
  { id: "hilo", name: "Hi-Lo", line: "A classic higher-or-lower concept with a sophisticated contemporary card aesthetic.", art: { "2d": hilo2d, "3d": hilo3d }, video: { "3d": "/media/oryva-original-hilo-3d-v1.mp4" } },
];
