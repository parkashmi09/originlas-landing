import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

/** The top bar every proposal template shares: logo, which template this is, back to the five. */
export function PropBar({ name }: { name: string }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-[var(--header-h)] items-center gap-4 bg-canvas/90 px-5 shadow-[0_1px_0_rgb(217_194_126/.14)] md:px-8">
      <Logo />
      <span className="hidden text-[11px] tracking-[.22em] text-gold uppercase sm:inline">Template · {name}</span>
      <Link href="/proposal" className="ml-auto whitespace-nowrap py-3 text-[12px] font-medium tracking-[.16em] text-muted uppercase hover:text-gold-hi">← All five</Link>
    </header>
  );
}
