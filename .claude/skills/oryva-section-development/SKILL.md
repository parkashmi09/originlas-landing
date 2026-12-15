---
name: oryva-section-development
description: Build ORYVA sections one at a time: preview on /preview, owner approves, then the real component in src/components/sections with the shared tokens, reveal motion and phone-first layout. Use when building or changing any section (Hero, Why Original Games, Originals, Mythology, Virtual Sports, Contact, Footer).
---

# ORYVA section development

- Spec: the section's chapter in `/Users/apple/Developer/cfz/original-portfolio-master-prompt.md`.
- Order (Phase 4): Header+Hero → Why Original Games → Originals → Ram vs Ravan → Monkey King, Kitsune, Anubis →
  Virtual Sports → Contact → Footer and dividers.
- Show first: add the section's options to `/preview` (2-3 directions), the owner picks, then build.

## Code
- Next.js 16 App Router, Tailwind 4 tokens from `src/app/globals.css` (bg-canvas, text-muted, text-gold, .t-silver,
  .kicker, .pill-cream, .pill-line, .tnum). No hex in components.
- Brand text only from `src/lib/site.ts`. Content (games, odds, copy) in `src/lib/*.ts`, not in JSX.
- One file per section in `src/components/sections/`. Images through `next/image` from `@assets/...`, WebP only.
- Motion: `data-reveal` blocks (components/Reveal), GSAP + ScrollTrigger only for scroll-driven scenes
  (Ram vs Ravan, hero parallax). Always honour `prefers-reduced-motion`.
- Numbers: RTP and odds stay "XX" with a Sample tag. Team names as text only.
- After every section: `npx tsc --noEmit`, `npx eslint src`, then `oryva-ui-quality`, then commit locally.
