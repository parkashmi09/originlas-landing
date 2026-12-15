import type { StaticImageData } from "next/image";
import ram from "@assets/mythology/oryva-myth-ram-v1.webp";
import wukong from "@assets/mythology/oryva-myth-wukong-v1.webp";
import kitsune from "@assets/mythology/oryva-myth-kitsune-v1.webp";
import anubis from "@assets/mythology/oryva-myth-anubis-v1.webp";

// The Mythology collection: one game per culture, shown as cinematic panels (owner). `video` takes a Flow clip that
// plays over the still once one is approved.
export type Myth = { id: string; culture: string; name: string; line: string; art: StaticImageData; video?: string; videoPhone?: string };

export const MYTHOLOGY: Myth[] = [
  { id: "ram", culture: "Ramayana", name: "Tales of Ramayan", line: "The arrow that ended an age — a 3D epic of courage and dharma.", art: ram, video: "/media/oryva-myth-ram-v1.mp4", videoPhone: "/media/oryva-myth-ram-phone-v1.mp4" },
  { id: "wukong", culture: "China", name: "Monkey King", line: "Cloud-riding mischief and a staff that bends the heavens.", art: wukong, video: "/media/oryva-myth-wukong-v1.mp4", videoPhone: "/media/oryva-myth-wukong-phone-v1.mp4" },
  { id: "kitsune", culture: "Japan", name: "Kitsune", line: "Nine tails, lantern light and a spirit-fox's riddle.", art: kitsune, video: "/media/oryva-myth-kitsune-v1.mp4", videoPhone: "/media/oryva-myth-kitsune-phone-v1.mp4" },
  { id: "anubis", culture: "Egypt", name: "Anubis", line: "Gold, sand and the scales of the underworld.", art: anubis, video: "/media/oryva-myth-anubis-v1.mp4", videoPhone: "/media/oryva-myth-anubis-phone-v1.mp4" },
];
