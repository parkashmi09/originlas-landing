import { Header } from "@/components/shell/Header";
import { Hero } from "@/components/sections/Hero";
import { Originals } from "@/components/sections/Originals";
import { WhyV5 } from "@/components/sections/why-variants/V5";
import { VirtualSports } from "@/components/sections/VirtualSports";
import { Mythology } from "@/components/sections/Mythology";
import { JumboFlush } from "@/components/sections/JumboFlush";
import { Reveal } from "@/components/Reveal";
import { Contact } from "@/components/sections/Contact";
import { GameModalProvider } from "@/components/GameModal";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollToTop } from "@/components/ScrollToTop";
import { BackgroundFX } from "@/components/BackgroundFX";
import { Preloader } from "@/components/Preloader";

import { Revenue } from "@/components/sections/deck/Revenue";
import { MythLoop } from "@/components/sections/deck/MythLoop";
import { Cricket } from "@/components/sections/deck/Cricket";
import { Next3D } from "@/components/sections/deck/Next3D";
import { Control } from "@/components/sections/deck/Control";
import { Launch } from "@/components/sections/deck/Launch";
import Image from "@/components/Img";
import roulette from "@assets/deck/origo-deck-roulette-hall-v1.webp";
import arvr from "@assets/deck/origo-deck-arvr-v1.webp";
import studio from "@assets/deck/origo-deck-brand-studio-v1.webp";
const art = (src: typeof roulette) => <Image placeholder="blur" src={src} alt="" fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />;

// The home page, built section by section after each is approved on /preview (master prompt, Phase 4).
export default function Home() {
  return (
    <>
      <BackgroundFX />
      <SmoothScroll />
      <ScrollToTop />
      <Preloader />
      <Reveal />
      <Header />
      <GameModalProvider>
      <main>
        <Hero />
        {/* Why Us: Variation 5 (orbit) from /preview/why, owner's pick */}
        <div id="advantage" className="mx-auto max-w-[1380px] scroll-mt-[calc(var(--header-h)+16px)] md:px-3"><WhyV5 /></div>
        {/* sections from the owner's deck (Original Games, next-gen) */}
        <Revenue />
        <Originals preview />
        <Mythology />
        <MythLoop />
        <VirtualSports />
        <Cricket />
        <JumboFlush />
        <Next3D roulette={art(roulette)} arvr={art(arvr)} />
        <Control studio={art(studio)} />
        <Launch />
        <Contact />
      </main>
      </GameModalProvider>
    </>
  );
}
