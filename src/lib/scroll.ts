/**
 * Owner: on phones and tablets (stacked layouts) picking a game or sport scrolls smoothly to its preview, so it is
 * seen whole. Desktop shows the preview beside the picker, so it does nothing there. Uses the page's Lenis when on.
 */
export function revealOnStack(id: string) {
  if (!matchMedia("(max-width: 1023px)").matches) return;
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64;
    const top = el.getBoundingClientRect().top + scrollY - header - 12;
    const lenis = (window as unknown as { origoLenis?: { scrollTo: (y: number) => void } | null }).origoLenis;
    if (lenis) lenis.scrollTo(top);
    else scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
}
