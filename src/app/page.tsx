import { Header } from "@/components/shell/Header";
import { Hero } from "@/components/sections/Hero";
import { Originals } from "@/components/sections/Originals";
import { WhyOriginals } from "@/components/sections/WhyOriginals";
import { VirtualSports } from "@/components/sections/VirtualSports";
import { Mythology } from "@/components/sections/Mythology";
import { JumboFlush } from "@/components/sections/JumboFlush";
import { Reveal } from "@/components/Reveal";
import { Contact } from "@/components/sections/Contact";
import { GameModalProvider } from "@/components/GameModal";
import { SmoothScroll } from "@/components/SmoothScroll";

// The home page, built section by section after each is approved on /preview (master prompt, Phase 4).
export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Reveal />
      <Header />
      <GameModalProvider>
      <main>
        <Hero />
        <WhyOriginals />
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
