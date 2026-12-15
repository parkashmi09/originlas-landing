import type { StaticImageData } from "next/image";
import ram from "@assets/mythology/oryva-myth-ram-v1.webp";
import wukong from "@assets/mythology/oryva-myth-wukong-v1.webp";
import kitsune from "@assets/mythology/oryva-myth-kitsune-v1.webp";
import anubis from "@assets/mythology/oryva-myth-anubis-v1.webp";

// The Mythology collection: one game per culture, shown as cinematic panels (owner). `video` takes a Flow clip that
// plays over the still once one is approved.
export type Myth = { id: string; culture: string; name: string; line: string; art: StaticImageData; video?: string };

export const MYTHOLOGY: Myth[] = [
  { id: "ram", culture: "Ramayana", name: "Ram vs Ravan", line: "The arrow that ended an age — a 3D epic of courage and dharma.", art: ram },
  { id: "wukong", culture: "China", name: "Monkey King", line: "Cloud-riding mischief and a staff that bends the heavens.", art: wukong },
  { id: "kitsune", culture: "Japan", name: "Kitsune", line: "Nine tails, lantern light and a spirit-fox's riddle.", art: kitsune },
  { id: "anubis", culture: "Egypt", name: "Anubis", line: "Gold, sand and the scales of the underworld.", art: anubis },
];
