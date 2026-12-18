"use client";

import type { CSSProperties } from "react";
import { useState } from "react";

/**
 * The services hub: the S as a glowing chip, the six business terms around it, and beyond each term the thing we
 * actually build. Light leaves the S, runs to a term (it lights up), then on to its deliverable (it lights up).
 * The art is one SVG for the lines plus HTML tiles placed in the same 1200 x 650 space; the list under it is what
 * screen readers get, and what phones see.
 */

export type HubBranch = { term: string; termIcon: string; tool: string; toolIcon: string };

const W = 1200;
const H = 650;
const CX = W / 2;
const CY = 320;
const CHIP = 150;
const PORT_DY = [-32, 0, 32];
// left side; the right side mirrors it. Top, middle, bottom.
const INNER = [
  { x: 410, y: 180 },
  { x: 250, y: CY },
  { x: 410, y: 460 },
];
const OUTER = [
  { x: 250, y: 64 },
  { x: 90, y: CY },
  { x: 250, y: 576 },
];

// one lap, and when each branch fires (L0, L1, L2, R0, R1, R2), interleaved left and right
const LAP = 7;
const START = [0, 4.6, 2.3, 3.45, 1.15, 5.75];
const TO_TERM = 0.9; // light from the S to the term
const TO_TOOL = 0.8; // light from the term to the deliverable

type Pt = { x: number; y: number };
const r = (n: number) => Math.round(n * 10) / 10;
// horizontal tangents at both ends: the soft S-bends of the reference
const curve = (a: Pt, b: Pt) => {
  const mx = r((a.x + b.x) / 2);
  return `M${r(a.x)} ${r(a.y)}C${mx} ${r(a.y)} ${mx} ${r(b.y)} ${r(b.x)} ${r(b.y)}`;
};
const pct = (x: number, total: number) => `${(x / total) * 100}%`;

function branchGeometry(k: number) {
  const side = k < 3 ? -1 : 1;
  const row = k % 3;
  const mirror = (p: Pt) => ({ x: side < 0 ? p.x : W - p.x, y: p.y });
  const port = { x: CX + side * (CHIP / 2), y: CY + PORT_DY[row] };
  const inner = mirror(INNER[row]);
  const outer = mirror(OUTER[row]);
  return { port, inner, outer, toTerm: curve(port, inner), toTool: curve(inner, outer) };
}

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

export default function ServiceHub({ branches, mark }: { branches: HubBranch[]; mark: string }) {
  const [paused, setPaused] = useState(false);
  const geo = branches.map((_, k) => branchGeometry(k));

  return (
    <figure className={`hub${paused ? " is-paused" : ""}`} style={{ "--hub-lap": `${LAP}s` } as CSSProperties}>
      <div className="hub-art" aria-hidden="true">
        <svg viewBox={`0 0 ${W} ${H}`} className="hub-lines">
          <g className="hub-base">
            {geo.map((g, k) => (
              <g key={k}>
                <path d={g.toTerm} />
                <path d={g.toTool} className="hub-outer" />
              </g>
            ))}
          </g>
          {geo.map((g, k) => (
            <g key={k}>
              {["hub-beam", "hub-core"].map((cls) => (
                <g key={cls} className={cls}>
                  <path d={g.toTerm} pathLength={1} className="hub-pulse hub-pulse-a" style={delay(START[k])} />
                  <path
                    d={g.toTool}
                    pathLength={1}
                    className="hub-pulse hub-pulse-b hub-outer"
                    style={delay(START[k] + TO_TERM + 0.05)}
                  />
                </g>
              ))}
            </g>
          ))}
          <g className="hub-ports">
            {geo.map((g, k) => (
              <circle key={k} cx={g.port.x} cy={g.port.y} r={4} />
            ))}
          </g>
        </svg>

        <div className="hub-chip" style={{ left: pct(CX, W), top: pct(CY, H), width: pct(CHIP, W) }}>
          <span className="hub-ring hub-ring-1" />
          <span className="hub-ring hub-ring-2" />
          <span className="hub-chip-face" dangerouslySetInnerHTML={{ __html: mark }} />
        </div>

        {branches.map((b, k) => {
          const g = geo[k];
          return [
            { p: g.inner, name: b.term, icon: b.termIcon, at: START[k] + TO_TERM - 0.05, cls: "hub-tile is-term" },
            {
              p: g.outer,
              name: b.tool,
              icon: b.toolIcon,
              at: START[k] + TO_TERM + 0.05 + TO_TOOL - 0.05,
              cls: "hub-tile is-tool",
            },
          ].map((t) => (
            <div key={t.name} className={t.cls} style={{ left: pct(t.p.x, W), top: pct(t.p.y, H) }}>
              <span className="hub-tile-box">
                <span className="hub-tile-glow" style={delay(t.at)} />
                <span className="hub-tile-ic" dangerouslySetInnerHTML={{ __html: t.icon }} />
              </span>
              <span className="hub-tile-name">{t.name}</span>
            </div>
          ));
        })}
      </div>

      <ul className="hub-list" aria-label="What we build">
        {branches.map((b) => (
          <li key={b.term}>
            <span className="hub-list-ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: b.termIcon }} />
            <span>
              <b>{b.term}</b>
              <span>{b.tool}</span>
            </span>
          </li>
        ))}
      </ul>

      <figcaption className="stage-cap">
        <span>Everything runs out of one S: each part of the business, and the thing we build for it.</span>
        <button type="button" className="text-button" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </figcaption>
    </figure>
  );
}
