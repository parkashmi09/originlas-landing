// Section 02 copy (master prompt, section 9) and the hero's benefit strip. Compliance (section 22): RTP stays "XX%"
// with a Sample tag, No GGR is a proposed model subject to terms, and no integration time, certification or figure.
import { site } from "@/lib/site";

export type MarkKey = "ggr" | "rtp" | "api" | "fair" | "brand" | "mobile";

export const ADVANTAGE = {
  eyebrow: `The ${site.name} Advantage`,
  title: "Original Thinking.",
  titleGold: "Operator-First Design.",
  line: "Distinctive gaming experiences designed around the needs of operators, with a focus on flexibility, performance and seamless integration.",
};

export const ADVANTAGES: { mark: MarkKey; title: string; label: string; line: string }[] = [
  { mark: "ggr", title: "No GGR", label: "Commercial flexibility", line: "A proposed commercial model without GGR-based revenue sharing on our side, subject to agreed operator terms." },
  { mark: "rtp", title: "RTP Control", label: "Your configuration", line: "Choose the RTP for each game within its approved ranges, with final specifications documented per configuration." },
  { mark: "api", title: "One Integration", label: "A single API", line: "Every original game through one API, designed for a straightforward integration into your platform." },
  { mark: "fair", title: "Transparent Play", label: "Open mathematics", line: "Clear game mathematics and round results designed to be verifiable, so players and operators can trust each outcome." },
  { mark: "brand", title: "Your Brand", label: "White-label skins", line: "Games dressed in your colours and identity, so every table feels part of your own casino." },
  { mark: "mobile", title: "Mobile First", label: "Built for phones", line: "Designed for the phone first and scaled up to desktop, with quick rounds and responsive play." },
];

export const HERO_BENEFITS: { mark: MarkKey; label: string }[] = [
  { mark: "ggr", label: "No GGR" },
  { mark: "rtp", label: "RTP control" },
  { mark: "api", label: "One API" },
  { mark: "mobile", label: "Mobile first" },
];
