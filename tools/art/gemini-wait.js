// chrome-devtools evaluate_script source: waits (up to 150s) until Gemini shows one more generated image than window.__n,
// then bumps window.__n. Set window.__n to the current count before sending the prompt.
async () => {
  const count = () => [...document.querySelectorAll("img")].filter((i) => i.alt.includes("AI generated") && i.naturalWidth > 400 && i.complete).length;
  const want = (window.__n ?? 0) + 1;
  const start = Date.now();
  while (Date.now() - start < 150000) {
    if (count() >= want) { window.__n = count(); return { done: true, n: window.__n }; }
    await new Promise((r) => setTimeout(r, 3000));
  }
  return { done: false, n: count() };
}
