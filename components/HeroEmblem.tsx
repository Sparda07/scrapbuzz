"use client";

import { useEffect, useRef, useState } from "react";

type Node = { i: number; name: string; icon: string };

// Blocks land in this order, from where they start (x, y in px, rotation in deg): the brand kit's Assemble motion.
const LAND = [1, 2, 3, 5, 4, 0];
const FROM: [number, number, number][] = [[-34, -30, -40], [40, -36, 40], [-46, 4, -30], [44, 8, 30], [-30, 40, 25], [38, 44, -35]];

export default function HeroEmblem({ svg, nodes }: { svg: string; nodes: Node[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = root.querySelector(".hero-s");
    if (!s) return;
    root.classList.add("is-assembling");
    const spring = "cubic-bezier(.2, 1.3, .35, 1)";
    s.querySelectorAll<SVGPathElement>(".md").forEach((p) => {
      const i = Number(p.dataset.i);
      const [x, y, r] = FROM[i];
      p.animate(
        [{ transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(.6)`, opacity: 0 }, { transform: "none", opacity: 1 }],
        { duration: 650, delay: 120 + LAND.indexOf(i) * 80, easing: spring, fill: "backwards" },
      );
    });
    const t = window.setTimeout(() => root.classList.remove("is-assembling"), 120 + 5 * 80 + 520);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <figure className={`stage${paused ? " is-paused" : ""}`} ref={ref}>
      <div className="stage-art" dangerouslySetInnerHTML={{ __html: svg }} />
      <ul className="stage-list cz-on" aria-label="What we build">
        {nodes.map((n) => (
          <li key={n.name}>
            <span className="plate-ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: n.icon }} />
            <span className="plate-name">
              {n.name}
              <span className={`plate-hot cz-n${n.i}`} aria-hidden="true">
                {n.name}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <figcaption className="stage-cap">
        <span>Everything a new business needs locks into one S. The bolt in the middle is our own products.</span>
        <button type="button" className="text-button" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </figcaption>
    </figure>
  );
}
