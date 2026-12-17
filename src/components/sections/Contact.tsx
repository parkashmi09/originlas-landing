import { Logo } from "@/components/brand/Logo";
import { site } from "@/lib/site";

const WHATSAPP_NUMBER = "916283431134"; // +91 62834 31134
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi! I'd like a demo of your original games for my platform.",
)}`;

/**
 * Section 07, Partner With Us: where every Book a Demo lands. One tap opens a WhatsApp chat with the studio.
 * The footer row closes the page.
 */
export function Contact() {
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

        <div data-reveal="" style={{ "--i": 3 } as React.CSSProperties} className="flex flex-col items-start justify-center gap-6 rounded-[28px] bg-deep p-8 shadow-e3 md:p-12">
          <p className="font-display text-[28px] leading-tight md:text-[38px]">
            Let&apos;s talk on <span className="t-gold">WhatsApp.</span>
          </p>
          <p className="max-w-[420px] text-[15px] leading-7 text-text/80">
            Skip the forms. Message us directly and get a live demo, pricing and answers in minutes — not days.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-[#0b141a] shadow-e2 transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#25D366]/60"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
              <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.515 5.26l-.999 3.648 3.973-1.042zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
            Chat on WhatsApp
          </a>
          <p className="text-[13px] text-muted">or call / message +91 62834 31134</p>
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
