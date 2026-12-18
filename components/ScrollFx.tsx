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

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of els) {
        if (still.matches) {
          el.style.setProperty("--p", "1");
          continue;
        }
        const end = Number(el.dataset.scroll || 0.3);
        const top = el.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, (vh - top) / (vh * (1 - end))));
        el.style.setProperty("--p", p.toFixed(4));
      }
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
