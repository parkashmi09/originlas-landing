"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { NAV } from "@/lib/nav";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { WHATSAPP_URL } from "@/lib/whatsapp";

/**
 * Sits in the hero at the top, then turns into a dark translucent bar with a thin lower line once the page moves.
 * The link for the section on screen is marked. Phones get a full-screen emerald menu with large stacked links.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-500 motion-safe:animate-[fade-down_.8s_var(--ease-out)_both]",
      scrolled ? "bg-canvas/75 shadow-[0_1px_0_rgb(217_194_126/.14)] backdrop-blur-md" : "bg-transparent")}>
      <div className="mx-auto flex h-[var(--header-h)] max-w-[1380px] items-center gap-6 px-5 md:px-8">
        <a href="#top" aria-label={`${site.name} home`} className="py-2"><Logo /></a>
        <nav aria-label="Main" className="ml-auto hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={cn("relative py-3 text-[12px] font-medium tracking-[.16em] uppercase transition-colors",
              active === n.id ? "text-gold-hi" : "text-text/75 hover:text-text")}>
              {n.label}
              <span aria-hidden="true" className={cn("absolute inset-x-0 bottom-1.5 h-px origin-left bg-gold transition-transform duration-500", active === n.id ? "scale-x-100" : "scale-x-0")} />
            </a>
          ))}
        </nav>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="pill pill-line ml-auto hidden h-11 lg:ml-4 lg:inline-flex">Book a Demo</a>
        <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}
          className="ml-auto grid size-11 place-items-center rounded-full shadow-[inset_0_0_0_1px_rgb(217_194_126/.4)] lg:hidden">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 8h16M8 16h12" /></svg>
        </button>
      </div>

      {/* phones: the full-screen menu */}
      <div role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} inert={!open}
        style={{ backgroundColor: "#020d09" }}
        className={cn("fixed inset-0 z-50 h-[100dvh] w-screen flex flex-col bg-[radial-gradient(80%_60%_at_80%_0%,rgb(8_127_91/.35),transparent_70%)] px-6 pb-10 transition-[opacity,visibility] duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0")}>
        <div className="flex h-[var(--header-h)] items-center">
          <Logo />
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="ml-auto grid size-11 place-items-center rounded-full shadow-[inset_0_0_0_1px_rgb(217_194_126/.4)]">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <nav aria-label="Menu" className="mt-10 flex flex-col">
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
              className={cn("border-b border-line py-5 font-display text-[38px] leading-none transition-[opacity,transform] duration-700 ease-[var(--ease-out)]",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0")}>{n.label}</a>
          ))}
        </nav>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="pill pill-cream mt-auto w-full">Book a Demo</a>
      </div>
    </header>
  );
}
