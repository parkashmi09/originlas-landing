import Image from "next/image";
import type { Metadata } from "next";
import heroWeb from "@assets/hero/oryva-hero-portal-web-v1.webp";
import heroPhone from "@assets/hero/oryva-hero-portal-phone-v1.webp";
import { Logo, Mark, type MarkKind } from "@/components/brand/Logo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Creative preview", robots: { index: false } };

// Phase 3 of the master prompt: the owner picks a logo, confirms palette and type, and picks a hero layout here
// before any section is built.
const MARKS: [MarkKind, string, string][] = [
  ["twin", "A · Twin arcs", "Two arcs that interlock: two worlds, one studio."],
  ["ribbon", "B · Ribbon", "One band folded into a loop: motion and craft."],
  ["orbit", "C · Orbit", "A ring holding an inner world: many universes inside one."],
];
const PALETTE: [string, string][] = [["Canvas", "#010805"], ["Deep", "#03130d"], ["Surface", "#0a2a20"], ["Emerald", "#087f5b"], ["Accent", "#19b884"], ["Gold", "#d9c27e"], ["Champagne", "#f3e6b0"], ["Text", "#efe6cf"], ["Muted", "#a1ada6"]];

function Copy({ center }: { center?: boolean }) {
  return (
    <>
      <p className="kicker">{site.descriptor}</p>
      <h1 className="t-silver mt-4 font-display text-[44px] leading-[.98] md:text-[72px]">We Don&apos;t Follow the Game.<br /><span className="t-gold italic">We Create It.</span></h1>
      <p className={cn("mt-5 max-w-[440px] text-[15px] leading-7 text-text/80", center && "mx-auto")}>Discover original games, extraordinary worlds and immersive virtual sports, built for forward-thinking operators.</p>
      <div className={cn("mt-8 flex flex-wrap gap-3", center && "justify-center")}>
        <a href="#" className="pill pill-cream">Explore Our Games</a>
        <a href="#" className="pill pill-line">Book a Demo</a>
      </div>
    </>
  );
}

function HeroA() {
  // the spec: copy on the left 42%, the portal on the right 58%, bleeding past the container
  return (
    <div className="relative min-h-[760px] overflow-hidden md:min-h-[640px]">
      <Image src={heroWeb} alt="" sizes="100vw" className="absolute inset-0 hidden size-full object-cover object-right md:block" />
      <Image src={heroPhone} alt="" sizes="100vw" className="absolute inset-x-0 top-[150px] h-[440px] w-full object-cover [mask-image:linear-gradient(transparent,#000_22%,#000_72%,transparent)] md:hidden" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#010805_10%,transparent_55%)] max-md:bg-[linear-gradient(180deg,#010805_14%,transparent_30%,transparent_60%,#010805_80%)]" />
      <div className="relative flex min-h-[760px] flex-col justify-between px-6 py-10 md:min-h-[640px] md:w-[46%] md:justify-center md:px-12">
        <div className="max-md:[&>p:nth-of-type(2)]:hidden max-md:[&>div]:hidden"><Copy /></div>
        <div className="md:hidden">
          <p className="text-[15px] leading-7 text-text/80">Discover original games, extraordinary worlds and immersive virtual sports, built for forward-thinking operators.</p>
          <div className="mt-6 flex flex-wrap gap-3"><a href="#" className="pill pill-cream">Explore Our Games</a><a href="#" className="pill pill-line">Book a Demo</a></div>
        </div>
      </div>
    </div>
  );
}

function HeroB() {
  // centred: the portal frames the headline from behind
  return (
    <div className="relative grid min-h-[700px] place-items-center overflow-hidden px-6 text-center md:min-h-[640px]">
      <Image src={heroWeb} alt="" sizes="100vw" className="absolute inset-0 hidden size-full object-cover object-[78%_50%] opacity-60 md:block md:scale-x-[-1]" />
      <Image src={heroPhone} alt="" sizes="100vw" className="absolute inset-0 size-full object-cover opacity-55 md:hidden" />
      <div className="absolute inset-0 bg-[radial-gradient(45%_50%_at_50%_50%,rgb(1_8_5/.75),transparent)]" />
      <div className="relative max-w-[760px]"><Copy center /></div>
    </div>
  );
}

function HeroC() {
  // editorial: a huge two-line title across the width, the portal rising through it
  return (
    <div className="relative min-h-[720px] overflow-hidden px-6 py-12 md:min-h-[640px] md:px-12">
      <Image src={heroWeb} alt="" sizes="100vw" className="absolute inset-0 hidden size-full object-cover object-right md:block" />
      <Image src={heroPhone} alt="" sizes="100vw" className="absolute inset-x-0 bottom-0 h-[460px] w-full object-cover [mask-image:linear-gradient(transparent,#000_25%)] md:hidden" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#010805_20%,transparent_50%)]" />
      <div className="relative">
        <p className="kicker">{site.descriptor}</p>
        <h1 className="mt-4 font-display text-[54px] leading-[.9] uppercase md:text-[120px]"><span className="t-silver">We Create</span><br /><span className="t-gold italic normal-case">the game.</span></h1>
        <div className="mt-6 flex flex-wrap gap-3"><a href="#" className="pill pill-cream">Explore Our Games</a><a href="#" className="pill pill-line">Book a Demo</a></div>
      </div>
    </div>
  );
}

const Block = ({ n, title, note, children }: { n: string; title: string; note: string; children: React.ReactNode }) => (
  <section className="border-t border-line py-14">
    <p className="kicker">{n}</p>
    <h2 className="t-silver mt-3 font-display text-[34px] leading-none md:text-[44px]">{title}</h2>
    <p className="mt-3 max-w-[620px] text-muted">{note}</p>
    <div className="mt-8">{children}</div>
  </section>
);

export default function Preview() {
  return (
    <main className="mx-auto max-w-[1280px] px-5 pb-24 md:px-8">
      <header className="flex items-center justify-between py-6"><Logo /><span className="text-[11px] tracking-[.3em] text-muted uppercase">Creative preview · pick one each</span></header>

      <Block n="01" title="Logo" note="Three takes on the O monogram, drawn as SVG. Pick one; it then gets refined for monochrome and small sizes.">
        <div className="grid gap-4 md:grid-cols-3">
          {MARKS.map(([k, name, line]) => (
            <div key={k} className="rounded-3xl bg-deep p-8 shadow-e2">
              <Mark kind={k} className="size-28" />
              <div className="mt-8"><Logo kind={k} /></div>
              <div className="mt-4 flex items-center gap-3 text-text"><Mark kind={k} className="size-6 grayscale brightness-200" /><span className="text-[13px] font-semibold tracking-[.38em]">{site.name}</span></div>
              <p className="mt-6 font-display text-[22px]">{name}</p>
              <p className="mt-1 text-muted">{line}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block n="02" title="Palette and type" note="Taken from Jumbo Flush V2. Cormorant Garamond for statements, Montserrat for everything else; odds use tabular numbers.">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {PALETTE.map(([n, hex]) => (
            <div key={n}><div className="h-20 rounded-2xl shadow-[inset_0_0_0_1px_rgb(255_255_255/.08)]" style={{ background: hex }} /><p className="mt-2 text-[12px]">{n}</p><p className="tnum text-[11px] text-muted">{hex}</p></div>
          ))}
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div><p className="kicker">Display · Cormorant Garamond</p><p className="t-silver mt-3 font-display text-[56px] leading-none">Original worlds</p></div>
          <div><p className="kicker">Text · Montserrat</p><p className="mt-3 text-[15px] leading-7">Built for forward-thinking operators. RTP <span className="tnum font-semibold text-gold">XX%</span> · Odds <span className="tnum font-semibold text-gold">X.XX</span> <span className="ml-1 rounded-full bg-gold px-2 py-px text-[11px] font-semibold text-ink">Sample</span></p></div>
        </div>
      </Block>

      <Block n="03" title="Hero art" note="Made in Gemini: emerald glass and gold ribbons forming an abstract O. Desktop 16:9 and phone 9:16. This still becomes the first frame of the 8-second Flow video once approved.">
        <div className="grid gap-4 md:grid-cols-[2.2fr_1fr]">
          <Image src={heroWeb} alt="Hero art, desktop" sizes="(min-width: 768px) 860px, 100vw" className="rounded-3xl" />
          <Image src={heroPhone} alt="Hero art, phone" sizes="(min-width: 768px) 380px, 100vw" className="mx-auto max-h-[520px] w-auto rounded-3xl" />
        </div>
      </Block>

      <Block n="04" title="Hero layout" note="Three ways to set the hero. A is the master prompt's layout. Resize the window or open on a phone to see each one's phone version.">
        <div className="space-y-10">
          {([["A · Copy left, portal right", <HeroA key="a" />], ["B · Centred, portal behind", <HeroB key="b" />], ["C · Editorial title, portal rising", <HeroC key="c" />]] as const).map(([t, el]) => (
            <div key={t}><p className="mb-3 font-display text-[24px]">{t}</p><div className="overflow-hidden rounded-3xl bg-canvas shadow-e3">{el}</div></div>
          ))}
        </div>
      </Block>
    </main>
  );
}
