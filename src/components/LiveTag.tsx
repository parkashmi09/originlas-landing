import { cn } from "@/lib/utils";

// Owner: every playing video says "Live preview", so nobody takes it for a game they can click and play.
export function LiveTag({ className }: { className?: string }) {
  return (
    <span className={cn("pointer-events-none absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-full bg-canvas/75 px-2.5 py-1 text-[11px] leading-4 font-semibold tracking-[.14em] text-text uppercase ring-1 ring-line-gold backdrop-blur-sm sm:top-4 sm:left-4", className)}>
      <span className="vs-dot size-1.5 rounded-full bg-[#e5484d]" />Live preview
    </span>
  );
}
