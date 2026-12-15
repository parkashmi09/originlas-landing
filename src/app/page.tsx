import { site } from "@/lib/site";

// Placeholder until the Hero is approved on /preview (master prompt, Phase 3).
export default function Home() {
  return (
    <main className="grid min-h-svh place-items-center px-6 text-center">
      <div>
        <p className="kicker">{site.descriptor}</p>
        <h1 className="t-silver mt-4 font-display text-[56px] leading-none tracking-[.12em] md:text-[96px]">{site.name}</h1>
        <p className="mt-4 text-muted">The site is being built. See /preview for the creative direction.</p>
      </div>
    </main>
  );
}
