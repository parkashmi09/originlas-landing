import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { BackgroundFX } from "@/components/BackgroundFX";
import { GameModalProvider } from "@/components/GameModal";
import { Originals } from "@/components/sections/Originals";
import { site } from "@/lib/site";
import { Contact } from "@/components/sections/Contact";
import { GameGuide } from "@/components/sections/deck/GameGuide";
import { Head, Stats } from "@/components/sections/deck/ui";
import { WHATSAPP_URL } from "@/lib/whatsapp";

const STATS = [["45+", "original games"], ["90–110%", "RTP you set, per game"], ["1,000,000×", "top win in Limbo"], ["1 day", "to go live"]] as const;

export const metadata: Metadata = { title: "All games" };

/** Every Original in 2D and 3D (owner: home previews two and links here, so the home page loads less). */
export default function Games() {
  return (
    <>
      <BackgroundFX />
      <header className="fixed inset-x-0 top-0 z-40 flex h-[var(--header-h)] items-center gap-4 bg-canvas/90 px-5 shadow-[0_1px_0_rgb(217_194_126/.14)] md:px-8">
        <Link href="/" aria-label={`${site.name} home`} className="py-2"><Logo /></Link>
        <Link href="/" className="ml-auto whitespace-nowrap py-3 text-[12px] font-medium tracking-[.16em] text-muted uppercase hover:text-gold-hi">← Home</Link>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="pill pill-cream hidden h-11 sm:inline-flex">Book a Demo</a>
      </header>
      <GameModalProvider>
        <main className="pt-[var(--header-h)]">
          <div className="mx-auto flex max-w-[1380px] flex-col gap-10 px-5 pt-14 md:px-8 md:pt-20">
            <Head kicker="All games" title="Every Original," gold="in 2D and 3D." center
              lede="Fast rounds, simple rules and a known edge on every stake. Watch each game play below, then read how it works and what it pays." />
            <Stats items={STATS} />
          </div>
          <Originals />
          <GameGuide />
          <Contact />
        </main>
      </GameModalProvider>
    </>
  );
}
