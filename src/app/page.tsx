import { Header } from "@/components/shell/Header";
import { Hero } from "@/components/sections/Hero";
import { Reveal } from "@/components/Reveal";
import { SmoothScroll } from "@/components/SmoothScroll";
import { NAV } from "@/lib/nav";

// The home page, built section by section after each is approved on /preview (master prompt, Phase 4).
export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Reveal />
      <Header />
      <main>
        <Hero />
        {/* the sections still to build keep their anchors so the header links work */}
        {NAV.map((n) => (
          <section key={n.id} id={n.id} className="mx-auto grid min-h-[60vh] max-w-[1380px] place-items-center border-t border-line px-5 text-center">
            <div><p className="kicker">Next</p><p className="t-silver mt-3 font-display text-[40px]">{n.label}</p><p className="mt-2 text-muted">Comes after the hero is approved.</p></div>
          </section>
        ))}
        <section id="contact" className="h-px" />
      </main>
    </>
  );
}
