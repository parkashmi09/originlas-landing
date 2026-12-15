import type { Metadata } from "next";
import { BackgroundFX } from "@/components/BackgroundFX";
import { SportsPreview } from "./SportsPreview";

export const metadata: Metadata = { title: "Sport picker preview", robots: { index: false } };

export default function Page() {
  return (
    <main className="mx-auto max-w-[1380px] px-5 pb-24 md:px-8">
      <BackgroundFX />
      <h1 className="pt-16 font-display text-[44px] text-text">Virtual sports picker · 5 designs</h1>
      <p className="mt-2 text-muted">The sport tabs and the Mobile/Web switch, at phone width (390). Tap them; they work. Pick a number.</p>
      <SportsPreview />
    </main>
  );
}
