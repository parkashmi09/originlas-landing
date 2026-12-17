import Image from "@/components/Img";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ART, COVER, PILLARS } from "@/lib/proposal";

export const metadata = { title: "Proposal · Pick a template" };

const FIVE = [
  { href: "/proposal/cinematic", name: "Cinematic", line: "A full-screen cover, then one full-bleed art chapter per pillar. Feels like a film trailer.", art: COVER.web },
  { href: "/proposal/memo", name: "Memo", line: "A long-form document with a contents rail and plain tables. Reads like a board paper.", art: PILLARS[1].art },
  { href: "/proposal/bento", name: "Bento", line: "The whole proposal on one board of tiles. Everything at a glance.", art: ART.studio },
  { href: "/proposal/slides", name: "Slides", line: "A pitch deck: swipe sideways on desktop, one slide per screen on phones.", art: PILLARS[3].art },
  { href: "/proposal/journey", name: "Journey", line: "From kickoff to 2028 along one gold line, each stop with its art.", art: ART.arvr },
];

/** The chooser (owner: five templates for the 6 million proposal site, pick one to build). */
export default function Proposal() {
  return (
    <main className="mx-auto max-w-[1380px] px-5 py-10 md:px-8 md:py-16">
      <Logo />
      <p className="kicker mt-12">6 million proposal</p>
      <h1 className="t-silver mt-3 font-display text-[44px] leading-none md:text-[72px]">Five templates. <span className="t-gold italic">Pick one.</span></h1>
      <p className="mt-4 max-w-[620px] text-[15px] leading-7 text-text/80">Same content, same ORIGO look, five ways to tell it. Each works on phone and desktop.</p>
      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FIVE.map((t, i) => (
          <li key={t.href}>
            <Link href={t.href} className="group block overflow-hidden rounded-[24px] bg-deep shadow-e2 transition-shadow hover:shadow-[inset_0_0_0_1.5px_var(--gold),var(--e3)]">
              <div className="relative aspect-[16/10]"><Image placeholder="blur" src={t.art} alt="" fill sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /></div>
              <div className="p-6"><span className="text-[11px] tracking-[.2em] text-gold uppercase">Template {i + 1}</span><h2 className="mt-1 font-display text-[30px] text-text">{t.name}</h2><p className="mt-1 text-[14px] leading-6 text-muted">{t.line}</p></div>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
