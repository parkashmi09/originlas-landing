"use client";

import Image from "@/components/Img";
import { useEffect, useRef } from "react";
import heroWeb from "@assets/hero/oryva-hero-portal-web-v1.webp";
import heroPhone from "@assets/hero/oryva-hero-portal-phone-v1.webp";
import { HeroBenefits } from "@/components/sections/HeroBenefits";
import { HeroRings } from "@/components/sections/HeroRings";
import { site } from "@/lib/site";
import { WHATSAPP_URL } from "@/lib/whatsapp";

/**
 * Section 01 (owner picked layout A): copy on the left 42%, the emerald portal on the right, bleeding to the edges.
 * Phones stack eyebrow and headline, the portal large in the middle, then the line and buttons. The portal breathes
 * (slow zoom), the SVG orbits turn round it, and on scroll it sinks deeper as the copy lifts away. No scroll-jacking.
 */
export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const p = Math.min(scrollY / innerHeight, 1);
        stage.current?.style.setProperty("transform", `translate3d(0, ${p * 60}px, 0)`);
        stage.current?.style.setProperty("opacity", String(1 - p * .6));
        copy.current?.style.setProperty("transform", `translate3d(0, ${p * -40}px, 0)`);
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const line = "Discover original games, extraordinary worlds and immersive virtual sports, built for forward-thinking operators.";
  const buttons = (
    <>
      <div className="flex flex-wrap gap-3">
        <a href="#originals" className="pill pill-cream">Explore Our Games</a>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="pill pill-line">Book a Demo</a>
      </div>
      <HeroBenefits v={4} />
    </>
  );

  return (
    <section id="top" aria-label="Introduction" className="relative isolate min-h-[100svh] overflow-hidden">
      {/* the portal */}
      <div ref={stage} className="absolute inset-0 -z-10 will-change-transform [mask-image:linear-gradient(#000_70%,transparent)]">
        <div className="absolute inset-0 hidden md:block">
          <Image placeholder="blur" src={heroWeb} alt="" priority sizes="(min-width: 768px) 100vw, 1px" className="size-full object-cover object-[70%_50%] motion-safe:animate-[breathe_14s_ease-in-out_infinite_alternate]" />
          <HeroRings className="absolute top-1/2 left-[67%] aspect-square h-[92%] -translate-1/2 mix-blend-screen" />
        </div>
        <div className="absolute inset-x-0 top-[calc(var(--header-h)+150px)] h-[min(92vw,440px)] md:hidden">
          <Image placeholder="blur" src={heroPhone} alt="" priority sizes="(max-width: 767px) 100vw, 1px" className="size-full object-cover [mask-image:linear-gradient(transparent,#000_20%,#000_74%,transparent)] motion-safe:animate-[breathe_14s_ease-in-out_infinite_alternate]" />
          <HeroRings className="absolute top-[44%] left-1/2 w-[112%] -translate-1/2 mix-blend-screen" />
        </div>
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--canvas)_8%,rgb(1_8_5/.6)_34%,transparent_56%)] md:block" />
        {/* into the next section through a dark emerald fade */}
        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-[linear-gradient(transparent,rgb(1_8_5/.55)_60%,transparent)]" />
      </div>

      <div ref={copy} className="mx-auto flex min-h-[100svh] max-w-[1380px] flex-col px-5 pt-[calc(var(--header-h)+28px)] pb-4 md:justify-center md:pb-24 md:px-8 md:pt-[var(--header-h)]">
        <div className="md:w-[46%] lg:w-[42%]">
          <p data-reveal="" className="kicker" style={{ "--i": 0 } as React.CSSProperties}>{site.descriptor}</p>
          <h1 data-reveal="" style={{ "--i": 1 } as React.CSSProperties} className="t-silver mt-4 font-display text-[44px] leading-[.98] sm:text-[56px] lg:text-[76px] xl:text-[88px]">
            We Don&apos;t Follow the Game. <span className="t-gold block italic">We Create It.</span>
          </h1>
          <p data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="mt-6 hidden max-w-[440px] text-[15px] leading-7 text-text/80 md:block">{line}</p>
          <div data-reveal="" style={{ "--i": 3 } as React.CSSProperties} className="mt-9 hidden md:block">{buttons}</div>
        </div>
        {/* phones: the line and buttons sit under the portal */}
        <div className="relative mt-auto -mx-5 bg-[linear-gradient(transparent,rgb(1_8_5/.9)_35%,rgb(1_8_5/.9)_70%,transparent)] px-5 pt-16 pb-6 md:hidden">
          <p className="text-[15px] leading-7 text-text/85">{line}</p>
          <div className="mt-6">{buttons}</div>
        </div>
      </div>

      <a href="#advantage" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 py-2 text-[11px] tracking-[.32em] text-text/70 uppercase md:flex">
        Discover our world
        <span aria-hidden="true" className="relative h-10 w-px overflow-hidden bg-text/15"><span className="absolute inset-x-0 top-0 h-1/2 bg-gold motion-safe:animate-[drip_2s_ease-in-out_infinite]" /></span>
      </a>
    </section>
  );
}
