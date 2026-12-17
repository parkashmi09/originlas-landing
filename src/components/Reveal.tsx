"use client";

import { useEffect } from "react";

/**
 * Turns on the scroll entrances (owner: every element comes in, in 3D, as the page scrolls): each [data-reveal] swings
 * up from a tilt and fades in the first time it comes into view, staggered by its --i (globals.css, "Scroll reveal").
 * Besides the blocks marked by hand, every list item and every top-level block of a section is marked here, so new
 * content needs no markup. Content is visible until this runs, so nothing hides without JS.
 */
export function Reveal() {
  useEffect(() => {
    // phones skip the entrances (owner's iPhone recording: a fast scroll outran them and sections showed empty)
    if (matchMedia("(max-width: 767px)").matches) return;
    const root = document.documentElement;
    const mark = (el: HTMLElement, i: number) => {
      if (el.closest("[data-reveal]") || el.querySelector("[data-reveal]") || el.ariaHidden === "true") return;
      if (/absolute|fixed/.test(getComputedStyle(el).position)) return; // decoration layers stay put
      el.dataset.reveal = "";
      el.style.setProperty("--i", String(i));
    };
    // list items first (staggered among their siblings), then whatever top-level blocks are still unmarked
    document.querySelectorAll<HTMLElement>("main section li").forEach((li) => mark(li, [...li.parentElement!.children].indexOf(li)));
    document.querySelectorAll<HTMLElement>("main section > *").forEach((el) => mark(el, [...el.parentElement!.children].indexOf(el)));

    root.classList.add("reveal");
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      (e.target as HTMLElement).dataset.in = "";
      io.unobserve(e.target);
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => { io.disconnect(); root.classList.remove("reveal"); };
  }, []);
  return null;
}
