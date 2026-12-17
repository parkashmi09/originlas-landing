import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { BackgroundFX } from "@/components/BackgroundFX";
import { GameModalProvider } from "@/components/GameModal";
import { Originals } from "@/components/sections/Originals";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "All games" };

/** Every Original in 2D and 3D (owner: home previews two and links here, so the home page loads less). */
export default function Games() {
  return (
    <>
      <BackgroundFX />
      <header className="fixed inset-x-0 top-0 z-40 flex h-[var(--header-h)] items-center gap-4 bg-canvas/90 px-5 shadow-[0_1px_0_rgb(217_194_126/.14)] md:px-8">
        <Link href="/" aria-label={`${site.name} home`} className="py-2"><Logo /></Link>
        <Link href="/" className="ml-auto whitespace-nowrap py-3 text-[12px] font-medium tracking-[.16em] text-muted uppercase hover:text-gold-hi">← Home</Link>
        <Link href="/#contact" className="pill pill-cream hidden h-11 sm:inline-flex">Book a Demo</Link>
      </header>
      <GameModalProvider>
        <main className="pt-[var(--header-h)]"><Originals /></main>
      </GameModalProvider>
    </>
  );
}
