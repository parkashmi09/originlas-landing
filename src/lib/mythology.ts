import type { StaticImageData } from "next/image";
import ram from "@assets/mythology/oryva-myth-ram-v1.webp";
import wukong from "@assets/mythology/oryva-myth-wukong-v1.webp";
import kitsune from "@assets/mythology/oryva-myth-kitsune-v1.webp";
import anubis from "@assets/mythology/oryva-myth-anubis-v1.webp";

// The Mythology collection: one game per culture, shown as cinematic panels (owner). `video` takes a Flow clip that
// plays over the still once one is approved.
export type Myth = { id: string; culture: string; name: string; line: string; art: StaticImageData; video?: string; videoPhone?: string; winAt?: number; winX?: string };

export const MYTHOLOGY: Myth[] = [
  { id: "ram", culture: "Ramayana", name: "Tales of Ramayan", line: "The arrow that ended an age — a 3D epic of courage and dharma.", art: ram, video: "/media/oryva-myth-ram-v1.mp4", winAt: 9.6 },
  { id: "wukong", culture: "China", name: "Monkey King", line: "His staff from the Dragon King’s sea, then the White Bone Demon falls to it.", art: wukong, video: "/media/oryva-myth-wukong-v4.mp4", videoPhone: "/media/oryva-myth-wukong-phone-v4.mp4", winAt: 9.8, winX: "72×" },
  { id: "kitsune", culture: "Japan", name: "Kitsune", line: "Nine tails, then Miura-no-suke’s arrow — Tamamo-no-Mae becomes the Killing Stone.", art: kitsune, video: "/media/oryva-myth-kitsune-v4.mp4", videoPhone: "/media/oryva-myth-kitsune-phone-v4.mp4", winAt: 10.1, winX: "99×" },
  { id: "anubis", culture: "Egypt", name: "Anubis", line: "Set comes as a leopard and is branded; then the heart is weighed against Ma’at’s feather.", art: anubis, video: "/media/oryva-myth-anubis-v4.mp4", videoPhone: "/media/oryva-myth-anubis-phone-v4.mp4", winAt: 9.5, winX: "42×" },
];
