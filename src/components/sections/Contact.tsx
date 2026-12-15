"use client";

import { useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { site } from "@/lib/site";

const FIELDS = [
  { name: "name", label: "Name", type: "text", auto: "name" },
  { name: "company", label: "Company", type: "text", auto: "organization" },
  { name: "email", label: "Email", type: "email", auto: "email" },
] as const;

const field = "mt-2 block min-h-11 w-full rounded-2xl bg-surface px-4 py-3 text-[15px] text-text shadow-[inset_0_0_0_1px_rgb(255_255_255/.1)] outline-none placeholder:text-muted focus:shadow-[inset_0_0_0_1.5px_var(--gold)]";

/**
 * Section 07, Partner With Us: where every Book a Demo lands. The form sends nothing yet (no backend); submitting only
 * thanks the visitor. The footer row closes the page.
 */
export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" aria-label="Partner with us" className="relative mx-auto max-w-[1380px] scroll-mt-[calc(var(--header-h)+16px)] px-5 pt-14 pb-10 md:px-8 md:pt-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p data-reveal="" className="kicker" style={{ "--i": 0 } as React.CSSProperties}>Partner With Us</p>
          <h2 data-reveal="" style={{ "--i": 1 } as React.CSSProperties} className="t-silver mt-4 font-display text-[40px] leading-[1] md:text-[64px]">
            Bring Original Games <span className="t-gold block italic">to your platform.</span>
          </h2>
          <p data-reveal="" style={{ "--i": 2 } as React.CSSProperties} className="mt-5 max-w-[460px] text-[15px] leading-7 text-text/80">
            Tell us about your platform and we will set up a demo of the games your players will love.
          </p>
        </div>

        <div data-reveal="" style={{ "--i": 3 } as React.CSSProperties} className="rounded-[28px] bg-deep p-6 shadow-e3 md:p-10">
          {sent ? (
            <p role="status" className="font-display text-[28px] leading-tight md:text-[36px]">Thanks — we&apos;ll be in touch.</p>
          ) : (
            // shortcut: nothing is sent, the form only flips to the thank-you state; wire a real endpoint once one exists
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-5 sm:grid-cols-2">
              {FIELDS.map((f) => (
                <label key={f.name} className={f.name === "email" ? "text-[13px] font-medium sm:col-span-2" : "text-[13px] font-medium"}>
                  {f.label}
                  <input name={f.name} type={f.type} autoComplete={f.auto} required className={field} />
                </label>
              ))}
              <label className="text-[13px] font-medium sm:col-span-2">
                Message
                <textarea name="message" rows={4} className={field} />
              </label>
              <button type="submit" className="pill pill-cream sm:col-span-2 sm:justify-self-start">Request a Demo</button>
            </form>
          )}
        </div>
      </div>

      <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-text/10 pt-8 text-[13px] text-muted">
        <Logo />
        <p>© 2026 {site.name}</p>
        <p>18+ · Play responsibly</p>
      </footer>
    </section>
  );
}
