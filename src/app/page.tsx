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
import { BackgroundFX } from "@/components/BackgroundFX";
import { Splash } from "@/components/Splash";

// The home page, built section by section after each is approved on /preview (master prompt, Phase 4).
export default function Home() {
  return (
    <>
      <BackgroundFX />
      <SmoothScroll />
      {/* after SmoothScroll, so its effect finds Lenis to pause */}
      <Splash />
      <Reveal />
      <Header />
      <GameModalProvider>
      <main>
        <Hero />
        {/* Why Us: Variation 5 (orbit) from /preview/why, owner's pick */}
        <div id="advantage" className="mx-auto max-w-[1380px] scroll-mt-[calc(var(--header-h)+16px)] md:px-3"><WhyV5 /></div>
        <Originals />
        <Mythology />
        <VirtualSports />
        <JumboFlush />
        <Contact />
      </main>
      </GameModalProvider>
    </>
  );
}
