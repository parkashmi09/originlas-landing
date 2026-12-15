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
  { id: "wukong", culture: "China", name: "Monkey King", line: "The pillar that held the Eastern Sea shrinks into his staff — a Journey to the West epic.", art: wukong, video: "/media/oryva-myth-wukong-v3.mp4", videoPhone: "/media/oryva-myth-wukong-phone-v3.mp4", winAt: 6.7, winX: "72×" },
  { id: "kitsune", culture: "Japan", name: "Kitsune", line: "A tail for every hundred years; at nine, the fox turns celestial.", art: kitsune, video: "/media/oryva-myth-kitsune-v3.mp4", videoPhone: "/media/oryva-myth-kitsune-phone-v3.mp4", winAt: 6.0, winX: "99×" },
  { id: "anubis", culture: "Egypt", name: "Anubis", line: "The heart weighed against Ma'at's feather; balance opens the Field of Reeds.", art: anubis, video: "/media/oryva-myth-anubis-v3.mp4", videoPhone: "/media/oryva-myth-anubis-phone-v3.mp4", winAt: 6.0, winX: "42×" },
];
