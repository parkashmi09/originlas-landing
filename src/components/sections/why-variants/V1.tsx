import { ADVANTAGE, ADVANTAGES } from "@/lib/advantage";
import { cn } from "@/lib/utils";
import Image from "@/components/Img";
import type { StaticImageData } from "next/image";
import ggr from "@assets/icons/oryva-why-ggr-v1.webp";
import rtp from "@assets/icons/oryva-why-rtp-v1.webp";
import api from "@assets/icons/oryva-why-api-v1.webp";
import fair from "@assets/icons/oryva-why-fair-v1.webp";
import brand from "@assets/icons/oryva-why-brand-v1.webp";
import mobile from "@assets/icons/oryva-why-mobile-v1.webp";

// 3D icons made in Gemini (owner: modern 3D elements instead of line icons)
const ICON: Record<string, StaticImageData> = { ggr, rtp, api, fair, brand, mobile };

// Bento: No GGR gets the hero tile (2x2), the rest fill mixed sizes around it on emerald glass; the last tile spans
// the remaining three columns so the grid has no hole.
const SPAN = ["sm:col-span-2 lg:row-span-2", "", "", "lg:col-span-2", "", "sm:col-span-2 lg:col-span-3"];

export function WhyV1() {
  return (
    <section aria-label="Why original games, bento" className="relative isolate overflow-hidden px-5 py-20 md:px-10">
      <div className="max-w-[640px]">
        <p className="kicker">{ADVANTAGE.eyebrow}</p>
        <h2 className="t-silver mt-4 font-display text-[40px] leading-[1.02] sm:text-[56px]">{ADVANTAGE.title} <span className="t-gold block italic">{ADVANTAGE.titleGold}</span></h2>
        <p className="mt-5 text-[15px] leading-7 text-text/80">{ADVANTAGE.line}</p>
      </div>
      <ul className="mt-12 grid auto-rows-[minmax(200px,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ADVANTAGES.map((a, i) => (
          <li key={a.mark} className={cn("group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-surface/60 p-6 shadow-e2 ring-1 ring-line-gold backdrop-blur transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-e3 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-8", SPAN[i], i === 0 && "bg-[radial-gradient(80%_70%_at_20%_10%,rgb(8_127_91/.35),transparent_70%)] bg-elevated/70")}>
            <Image src={ICON[a.mark]} alt="" sizes="160px" className={cn("-mt-2 -ml-2 object-contain mix-blend-screen [mask-image:radial-gradient(closest-side,#000_70%,transparent)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg]", i === 0 ? "size-40 sm:size-52" : "size-28")} />
            <div className="mt-8">
              <p className="text-[11px] font-medium tracking-[.24em] text-gold uppercase">{a.label}</p>
              <h3 className={cn("mt-2 font-display leading-none", i === 0 ? "t-gold pb-2 !leading-[1.1] text-[52px] sm:text-[72px]" : "text-[30px] text-text")}>{a.title}</h3>
              <p className={cn("mt-3 text-muted", i === 0 ? "max-w-[420px] text-[15px] leading-7" : "text-[14px] leading-6")}>{a.line}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
