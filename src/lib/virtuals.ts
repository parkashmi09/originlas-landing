import type { StaticImageData } from "next/image";

// Section 05 (master prompt, section 12). Fixtures are demonstrations: team names are text only, odds never numbers (section 22).
export type Market = { name: string; picks: string[] };

export type Virtual = {
  id: "cricket" | "football" | "horses" | "greyhounds";
  name: string;
  short: string;
  pitch: string;
  fixture: string;
  status: string;
  /** what the placeholder stream draws until the video lands */
  ground: "oval" | "pitch" | "track";
  markets: Market[];
  video?: string;
  poster?: StaticImageData;
};

export const VIRTUALS: Virtual[] = [
  {
    id: "cricket",
    name: "Virtual Cricket",
    short: "Cricket",
    pitch: "The rhythm of cricket, recreated through immersive virtual stadium action.",
    fixture: "India vs Bangladesh (virtual)",
    status: "Simulated fixture",
    ground: "oval",
    markets: [
      { name: "Match Winner", picks: ["India", "Bangladesh"] },
      { name: "Next Over Runs", picks: ["Under", "Over"] },
    ],
    video: "/media/oryva-virtual-cricket-v1.mp4",
  },
  {
    id: "football",
    name: "Virtual Football",
    short: "Football",
    pitch: "A digitally created football experience with dynamic movement and stadium-scale atmosphere.",
    fixture: "North City vs West United",
    status: "Simulated fixture",
    ground: "pitch",
    markets: [
      { name: "Match Result (1X2)", picks: ["North City", "Draw", "West United"] },
      { name: "Next Goal", picks: ["North City", "None", "West United"] },
    ],
    video: "/media/oryva-virtual-football-v1.mp4",
  },
  {
    id: "horses",
    name: "Virtual Horse Racing",
    short: "Horse Racing",
    pitch: "An immersive virtual racing experience built around speed, movement and elegant racecourse presentation.",
    fixture: "Emerald Cup",
    status: "Simulated race",
    ground: "track",
    markets: [
      { name: "Win", picks: ["Midnight Crown", "Golden Horizon", "Silver Storm", "Emerald Spirit", "Velvet Comet", "Copper Mile"] },
    ],
    video: "/media/oryva-virtual-horse-racing-v1.mp4",
  },
  {
    id: "greyhounds",
    name: "Virtual Greyhound Racing",
    short: "Greyhound",
    pitch: "Fast-paced virtual racing captured through dynamic trackside visuals and continuous movement.",
    fixture: "Midnight Sprint",
    status: "Simulated race",
    ground: "track",
    markets: [
      { name: "Win", picks: ["1 · Night Runner", "2 · Rapid Shadow", "3 · Silver Flash", "4 · Golden Pace", "5 · Quiet Ember", "6 · Late Lantern"] },
    ],
    video: "/media/oryva-virtual-greyhound-v1.mp4",
  },
];
