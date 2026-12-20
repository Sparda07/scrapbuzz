"use client";

import { useEffect } from "react";

/**
 * Scroll-linked motion. Every [data-scroll] element gets --p, from 0 when its top reaches the bottom of the screen to
 * 1 when its top reaches --scroll-end of the screen (default 30%). The CSS turns --p into transform or opacity only.
 * Reduced motion: --p is 1 everywhere, so everything shows in its finished state.
 */
export default function ScrollFx() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll]"));
    if (!els.length) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const last = new Map<HTMLElement, string>();
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      // read every position first, then write, so the browser lays out once per frame
      const next = els.map((el) => {
        if (still.matches) return "1";
        const end = Number(el.dataset.scroll || 0.3);
        const top = el.getBoundingClientRect().top;
        return Math.min(1, Math.max(0, (vh - top) / (vh * (1 - end)))).toFixed(3);
      });
      els.forEach((el, i) => {
        if (last.get(el) === next[i]) return;
        last.set(el, next[i]);
        el.style.setProperty("--p", next[i]);
      });
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    still.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      still.removeEventListener("change", queue);
    };
  }, []);
  return null;
}
