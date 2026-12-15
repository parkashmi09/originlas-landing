// chrome-devtools evaluate_script source: waits (up to 100s) until ChatGPT has finished one more generated image
// than window.__n, then bumps window.__n. Set window.__n to the current count before the first use.
async () => {
  const count = () => new Set([...document.querySelectorAll("main img")].filter((i) => i.alt.startsWith("Generated image") && i.naturalWidth > 0 && i.complete).map((i) => i.currentSrc)).size;
  const want = (window.__n ?? 0) + 1;
  const start = Date.now();
  while (Date.now() - start < 100000) {
    if (count() >= want && !document.querySelector('[data-testid="stop-button"]')) { window.__n = count(); return { done: true, n: window.__n }; }
    await new Promise((r) => setTimeout(r, 3000));
  }
  return { done: false, n: count() };
}
