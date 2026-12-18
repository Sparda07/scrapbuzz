// Server-side wrapper around the brand kit's builder (lib/sb-core.js, copied from E:\scrap-buzz\brand\source).
// Everything here returns SVG strings, rendered once on the server.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const SB = require("./sb-core.js");

// The hero loop is longer than the brand kit default (5.2 s): the pulse runs the S, then the light leaves
// every block along the circuit, the whole circuit shows, and it fades before the next lap.
SB.MOTION.C = 10;

// Business icons for the six blocks, drawn on the brand kit's grid: 8 x 8 centred on 0,0, 1.1 stroke, round ends.
// s = stroked path, d = filled dots [x, y, r]. These replace the brand kit's product icons on this site.
Object.assign(SB.ICONS, {
  // Business automation: two steps joined by a flow
  software: { s: "M-3.3 -4H-1.7A0.7 0.7 0 0 1 -1 -3.3V-1.7A0.7 0.7 0 0 1 -1.7 -1H-3.3A0.7 0.7 0 0 1 -4 -1.7V-3.3A0.7 0.7 0 0 1 -3.3 -4ZM1.7 1H3.3A0.7 0.7 0 0 1 4 1.7V3.3A0.7 0.7 0 0 1 3.3 4H1.7A0.7 0.7 0 0 1 1 3.3V1.7A0.7 0.7 0 0 1 1.7 1ZM-2.5 -1V1.7A0.8 0.8 0 0 0 -1.7 2.5H1M2.5 1V-1.7A0.8 0.8 0 0 0 1.7 -2.5H-1" },
  // Customer management: two people
  systems: { s: "M-1.4 -1.2A1.6 1.6 0 1 0 -1.4 -4.4A1.6 1.6 0 1 0 -1.4 -1.2ZM-4.2 3.8V2.9A2.4 2.4 0 0 1 -1.8 0.5H-1A2.4 2.4 0 0 1 1.4 2.9V3.8M1.6 -4.3A1.6 1.6 0 0 1 1.6 -1.3M2.7 0.6A2.4 2.4 0 0 1 4.2 2.9V3.8" },
  // Digital presence: a globe
  web: { s: "M0 -4A4 4 0 1 0 0 4A4 4 0 1 0 0 -4ZM0 -4A1.7 4 0 0 0 0 4A1.7 4 0 0 0 0 -4ZM-4 0H4" },
  // AI customer support: a headset
  ai: { s: "M-3.6 0.6V-0.2A3.6 3.6 0 0 1 3.6 -0.2V0.6M-3.6 0.6H-2.8A0.8 0.8 0 0 1 -2 1.4V2.4A0.8 0.8 0 0 1 -2.8 3.2H-3.6ZM3.6 0.6H2.8A0.8 0.8 0 0 0 2 1.4V2.4A0.8 0.8 0 0 0 2.8 3.2H3.6ZM3.6 3.2V3.4A1 1 0 0 1 2.6 4.4H0.8" },
  // Performance marketing: a rising chart
  facebook: { s: "M-4 -4V3A1 1 0 0 0 -3 4H4M-2 1.4L-0.2 -0.6L1.2 0.8L3.8 -2M2 -2H3.8V-0.2" },
  // Brand and content: a pen nib
  instagram: { s: "M0 -4L3 -0.6L1.4 2.6H-1.4L-3 -0.6ZM0 -4V-0.5M-1.6 4.1H1.6", d: [[0, 0.6, 0.55]] },
});

export const C = SB.C as Record<string, string>;
export const MOTION = SB.MOTION as { C: number };

/** Our names for the six blocks, in the order the pulse runs through the S. */
export const BLOCKS: { id: string; name: string; line: string; col: "L" | "R"; row: "T" | "M" | "B" }[] =
  SB.SERVICES.map((s: { id: string; col: "L" | "R"; row: "T" | "M" | "B" }) => ({
    ...s,
    ...(
      {
        software: { name: "Business Automation", line: "Company apps that run your daily work" },
        systems: { name: "Customer Management", line: "CRM for leads, customers and sales" },
        web: { name: "Digital Presence", line: "Websites, from a landing page to a full store" },
        ai: { name: "AI Customer Support", line: "Chat bots that answer customers day and night" },
        facebook: { name: "Performance Marketing", line: "Ads that bring measurable customers" },
        instagram: { name: "Brand & Content", line: "Social content that builds the brand" },
      } as Record<string, { name: string; line: string }>
    )[s.id],
  }));

export const MARK_W: number = SB.MARK_W;
export const MARK_H: number = SB.MARK_H;
export const ROW_Y: Record<"T" | "M" | "B", number> = { T: SB.P.YT, M: SB.P.YM, B: SB.P.YB };
/** Where the bolt sits, for its label. */
export const CORE_Y = 43.3;

export const emblemCss = (): string => SB.css();

/** Lockup (mark + wordmark) in CSS-variable colours, so it follows the theme. */
export const lockup = (attrs = ""): string =>
  SB.lockup("var(--color-ink)", "var(--color-bolt)", { parts: true, attrs });

export const mark = (ink: string, spark: string, attrs = ""): string => SB.mark(ink, spark, { attrs });

export const icon = (id: string, color = "currentColor", attrs = ""): string =>
  SB.iconFile(id, { color }).replace("<svg ", `<svg ${attrs} `);

/** A service icon inside one block, as in the brand kit's labels. */
export const blockIcon = (id: string, blk = "var(--color-ink)", ic = "var(--color-paper)"): string =>
  id === "bolt"
    ? `<svg viewBox="0 0 24 20" aria-hidden="true"><rect width="24" height="20" rx="2.5" fill="${blk}"/><g transform="translate(12 10) scale(.32) translate(-25.1 -32.2)"><path fill="var(--color-bolt)" d="${SB.BOLT}"/></g></svg>`
    : `<svg viewBox="0 0 24 20" aria-hidden="true"><rect width="24" height="20" rx="2.5" fill="${blk}"/>${SB.icon(id, 12, 10, { color: ic })}</svg>`;


/* ---------- hero: the S as a chip on a circuit board ---------- */

export const STAGE = { W: 1200, H: 460 };

type Pt = [number, number];
const r1 = (n: number) => Math.round(n * 10) / 10;
const lenOf = (pts: Pt[]) => pts.slice(1).reduce((a, p, k) => a + Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]), 0);
const dOf = (pts: Pt[]) => "M" + pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join("L");

/**
 * The hero stage, one SVG: a faint circuit behind the S; the pulse runs through the S as in the brand kit,
 * and as it reaches each block a red light leaves that block along its trace, drawing the trace in behind it,
 * and lights the service's node at the end. When every block has fired, the whole circuit is lit; it then
 * fades back to faint and the lap starts again. All timings derive from the brand kit's pulse.
 */
export const heroStage = (): { svg: string; css: string; nodes: { i: number; name: string; side: "L" | "R" }[] } => {
  const { W, H } = STAGE;
  const M = SB.MOTION as { C: number; t0: number; v: number };
  const T = SB.track() as { AT: number[] };
  const Cy = M.C;
  const pct = (t: number) => `${r1(Math.min(Math.max((t / Cy) * 100, 0), 100))}%`;

  // the S, centred: 300 units tall
  const SH = 280,
    s = SH / MARK_H,
    SW = MARK_W * s,
    x0 = (W - SW) / 2,
    y0 = (H - SH) / 2;
  const P = SB.P as { XL: number; XR: number; YT: number; YM: number; YB: number };
  const EDGE = { L: { T: 1.46, M: 1.69, B: 0 }, R: { T: 50.2, M: 48.51, B: 48.74 } } as const;
  const yRow = (r: "T" | "M" | "B") => y0 + ROW_Y[r] * s;

  // nodes: one per service, three a side, spread wider than the rows so the traces bend at 45°
  const NODE = 64,
    NX = { L: 96, R: W - 96 },
    NY = { T: 70, M: H / 2, B: H - 86 };

  const SPEED = 520; // light speed along the traces, units a second

  type Trace = { d: string; len: number; t: number; dur: number; node?: number; weight: number };
  const traces: Trace[] = [];

  BLOCKS.forEach((b, i) => {
    const dir = b.col === "L" ? -1 : 1;
    const yb = yRow(b.row);
    const cx = x0 + (b.col === "L" ? P.XL : P.XR) * s;
    const edge = x0 + EDGE[b.col][b.row] * s;
    const kx = edge + dir * 44;
    const yn = NY[b.row];
    const dy = Math.abs(yn - yb);
    const pts: Pt[] = [[cx, yb], [kx, yb], [kx + dir * dy, yn], [NX[b.col] - dir * (NODE / 2), yn]];
    const len = lenOf(pts);
    const fire = M.t0 + T.AT[i] / M.v + 0.08;
    traces.push({ d: dOf(pts), len, t: fire, dur: len / SPEED, node: i, weight: 1 });

    // two loose traces per block: the scrap that leaves with it, ending in a via
    [-1, 1].forEach((side, k) => {
      const off = side * (b.row === "M" ? 26 : 22);
      const y = yb + off;
      const run = 120 + ((i * 37 + k * 53) % 90);
      const bend = 26 + ((i * 19 + k * 31) % 30);
      const sx = edge + dir * 6;
      const p2: Pt[] = [[cx, y], [sx + dir * 30, y], [sx + dir * (30 + bend), y + side * bend], [sx + dir * (30 + bend + run), y + side * bend]];
      traces.push({ d: dOf(p2), len: lenOf(p2), t: fire + 0.12 + k * 0.08, dur: lenOf(p2) / SPEED, weight: 0.6 });
    });
  });

  // the bolt fires up and down when it charges, halfway through the pulse
  const boltT = M.t0 + (T.AT[2] + 19) / M.v;
  const bx = x0 + 25.1 * s;
  ([[[bx - 18, y0 + 8], [bx - 18, 24]], [[bx + 18, y0 + SH - 8], [bx + 18, H - 24]]] as Pt[][]).forEach((p) =>
    traces.push({ d: dOf(p), len: lenOf(p), t: boltT, dur: lenOf(p) / SPEED, weight: 0.6 }),
  );

  // the order of a lap: every light runs its trace first; then the terms reveal one by one,
  // in the order the pulse reached their blocks; the whole board holds, then fades
  const lastLine = Math.max(...traces.map((t) => t.t + t.dur));
  const REVEAL_0 = lastLine + 0.35,
    REVEAL_STEP = 0.45,
    REVEAL_DUR = 0.7;
  const revealAt = (i: number) => REVEAL_0 + i * REVEAL_STEP;
  const FADE_START = revealAt(5) + REVEAL_DUR + 1.6,
    FADE_END = FADE_START + 0.9;
  if (FADE_END > Cy - 0.2) throw new Error(`hero loop too short: fade ends at ${FADE_END.toFixed(2)}s of ${Cy}s`);

  const LIGHT = 46;
  const kf: string[] = [];
  const rules: string[] = [];
  let paths = "";
  traces.forEach((tr, k) => {
    const L = r1(tr.len),
      a = tr.t,
      e = tr.t + tr.dur;
    const lit = 0.55 * tr.weight;
    // the light: a short dash that runs the trace once
    kf.push(`@keyframes cz-l${k}{0%,${pct(a)}{stroke-dashoffset:${LIGHT};opacity:1}${pct(e)}{stroke-dashoffset:${r1(-L)};opacity:1}${pct(e + 0.05)},100%{stroke-dashoffset:${r1(-L)};opacity:0}}`);
    // the trace, drawn in behind the light, held while the whole circuit shows, then faded
    kf.push(`@keyframes cz-t${k}{0%,${pct(a)}{stroke-dashoffset:${L};opacity:${lit}}${pct(e)}{stroke-dashoffset:0;opacity:${lit}}${pct(FADE_START)}{stroke-dashoffset:0;opacity:${lit}}${pct(FADE_END)},100%{stroke-dashoffset:0;opacity:0}}`);
    rules.push(`.cz-on .cz-l${k}{animation:cz-l${k} ${Cy}s linear infinite}.cz-on .cz-t${k}{animation:cz-t${k} ${Cy}s linear infinite}`);
    const sw = tr.weight === 1 ? 1.6 : 1.1;
    paths +=
      `<path class="cz-base" d="${tr.d}" stroke-width="${sw}"/>` +
      `<path class="cz-trace cz-t${k}" d="${tr.d}" stroke-width="${sw}" stroke-dasharray="${L} ${L}" stroke-dashoffset="${L}"/>` +
      `<g class="cz-light cz-l${k}" style="stroke-dashoffset:${LIGHT}"><path d="${tr.d}" stroke-width="${sw * 5}" stroke-opacity=".16" stroke-dasharray="${LIGHT} ${r1(L + LIGHT + 20)}"/><path d="${tr.d}" stroke-width="${sw + 0.6}" stroke-dasharray="${LIGHT} ${r1(L + LIGHT + 20)}"/></g>`;
    if (!tr.node && tr.node !== 0) {
      // a via at the loose end
      const m = /L([\d.-]+) ([\d.-]+)$/.exec(tr.d);
      if (m) paths += `<circle class="cz-via cz-t${k}v" cx="${m[1]}" cy="${m[2]}" r="3"/>`;
      kf.push(`@keyframes cz-v${k}{0%,${pct(tr.t + tr.dur)}{opacity:.25}${pct(tr.t + tr.dur + 0.06)},${pct(FADE_START)}{opacity:1}${pct(FADE_END)},100%{opacity:.25}}`);
      rules.push(`.cz-on .cz-t${k}v{animation:cz-v${k} ${Cy}s linear infinite}`);
    }
  });
  // .cz-light uses the dashoffset on its children: pass it down
  rules.push(`.cz-light path{stroke-dashoffset:inherit}`);

  // nodes: a faint socket at the end of each trace; the term (box, icon, name) rises into it on its turn
  let nodes = "";
  const nodeList: { i: number; name: string; side: "L" | "R" }[] = [];
  const ease = "animation-timing-function:cubic-bezier(.22,1,.36,1)";
  traces.forEach((tr) => {
    if (tr.node === undefined) return;
    const i = tr.node;
    const b = BLOCKS[i];
    const cx = NX[b.col],
      cy = NY[b.row];
    const r = revealAt(i);
    kf.push(
      `@keyframes cz-n${i}{0%,${pct(r)}{opacity:0;transform:translateY(10px);${ease}}${pct(r + REVEAL_DUR)},${pct(FADE_START)}{opacity:1;transform:translateY(0)}${pct(FADE_END)},100%{opacity:0;transform:translateY(0)}}` +
        // the socket glows as its term lands
        `@keyframes cz-k${i}{0%,${pct(r)}{opacity:.14}${pct(r + 0.15)}{opacity:.9}${pct(r + REVEAL_DUR)},100%{opacity:.14}}`,
    );
    rules.push(`.cz-on .cz-n${i}{animation:cz-n${i} ${Cy}s linear infinite}.cz-on .cz-k${i}{animation:cz-k${i} ${Cy}s linear infinite}`);
    const box = (cls: string) =>
      `<rect x="${cx - NODE / 2}" y="${cy - NODE / 2}" width="${NODE}" height="${NODE}" rx="16" class="${cls}"/>`;
    nodes +=
      box(`cz-socket cz-k${i}`) +
      `<g class="cz-term cz-n${i}">` +
      box("cz-box") +
      `<g transform="translate(${cx} ${cy}) scale(3)">${SB.icon(b.id, 0, 0, { color: "var(--color-ink)", sw: 0.75 })}</g>` +
      `<text x="${cx}" y="${cy + NODE / 2 + 28}" text-anchor="middle" class="cz-label">${b.name.replace("&", "&amp;")}</text>` +
      `</g>`;
    nodeList.push({ i, name: b.name, side: b.col });
  });
  nodeList.sort((p, q) => p.i - q.i);

  // the S itself: the brand emblem, blocks split so they can assemble
  const theme = {
    blk: "var(--color-ink)",
    bolt: "var(--color-bolt)",
    ic: "var(--color-paper)",
    hot: "var(--color-accent)",
    tr: "var(--color-paper)",
    trO: 0.22,
    pulse: "var(--color-accent)",
    glow: "var(--color-bolt)",
  };
  let em: string = SB.emblem({ id: "hero", theme });
  const joined = `<path fill="${theme.blk}" d="${SB.MODS.join("")}"/>`;
  if (!em.includes(joined)) throw new Error("sb-core emblem markup changed: cannot split the blocks");
  em = em.replace(joined, (SB.MODS as string[]).map((d, i) => `<path class="md" data-i="${i}" fill="${theme.blk}" d="${d}"/>`).join(""));
  em = em.replace("<svg ", `<svg x="${r1(x0)}" y="${r1(y0)}" width="${r1(SW)}" height="${SH}" class="sbe sbe-on hero-s" `).replace(' class="sbe sbe-on"', "");

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="stage-svg cz-on" aria-hidden="true" focusable="false">` +
    `<g class="cz" fill="none" stroke-linecap="round" stroke-linejoin="round">${paths}</g>` +
    `<g class="cz-nodes">${nodes}</g>` +
    em +
    `</svg>`;

  const css =
    `.cz-base{stroke:var(--color-ink);stroke-opacity:.07}` +
    `.cz-trace{stroke:var(--color-accent);opacity:0}` +
    `.cz-light{stroke:var(--color-accent);opacity:0}` +
    `.cz-via{fill:var(--color-accent);opacity:.25}` +
    `.cz-socket{fill:none;stroke:var(--color-accent);stroke-width:1.2;stroke-dasharray:3 5;opacity:.14}` +
    `.cz-box{fill:var(--color-paper-2);stroke:var(--color-rule-strong)}` +
    `.cz-term{opacity:0}` +
    `.cz-label{font:600 15px var(--font-body);fill:var(--color-ink)}` +
    rules.join("") +
    `@media (prefers-reduced-motion:reduce){.cz-on *{animation:none!important}.cz-trace{opacity:.45;stroke-dashoffset:0!important}.cz-via{opacity:1}.cz-term{opacity:1}}` +
    kf.join("");

  return { svg, css, nodes: nodeList };
};

/* ---------- services hub: the things we build, as icons in the same style as the block icons ---------- */

// 8 x 8 on 0,0, 1.1 stroke, round ends, like SB.ICONS. s = stroked path, d = filled dots [x, y, r].
const TOOL_ICONS: Record<string, { s: string; d?: [number, number, number][] }> = {
  // Websites: a page layout
  websites: { s: "M-3.2 -3.5H3.2A.8 .8 0 0 1 4 -2.7V2.7A.8 .8 0 0 1 3.2 3.5H-3.2A.8 .8 0 0 1 -4 2.7V-2.7A.8 .8 0 0 1 -3.2 -3.5ZM-4 -1.4H4M-1.2 -1.4V3.5" },
  // CRM: a pipeline board
  crm: { s: "M-3.6 -3.6H-1.6V3.6H-3.6ZM-1 -3.6H1V1.2H-1ZM1.6 -3.6H3.6V-0.6H1.6Z" },
  // Company apps: a phone
  apps: { s: "M-1.8 -4H1.8A1 1 0 0 1 2.8 -3V3A1 1 0 0 1 1.8 4H-1.8A1 1 0 0 1 -2.8 3V-3A1 1 0 0 1 -1.8 -4ZM-0.6 2.5H0.6" },
  // AI chat bots: a chat bubble
  bots: { s: "M-3 -3.4H3A1 1 0 0 1 4 -2.4V1.4A1 1 0 0 1 3 2.4H-0.6L-2.6 4V2.4H-3A1 1 0 0 1 -4 1.4V-2.4A1 1 0 0 1 -3 -3.4Z", d: [[-1.6, -0.5, 0.5], [0, -0.5, 0.5], [1.6, -0.5, 0.5]] },
  // Ads: a megaphone
  ads: { s: "M-4 -1.3V1.3H-2.2L2.6 3.8V-3.8L-2.2 -1.3ZM-2.2 1.3L-1.4 3.9M4 -1V1" },
  // Social posts: a picture post
  posts: { s: "M-3.2 -4H3.2A.8 .8 0 0 1 4 -3.2V3.2A.8 .8 0 0 1 3.2 4H-3.2A.8 .8 0 0 1 -4 3.2V-3.2A.8 .8 0 0 1 -3.2 -4ZM-4 2.3L-1.2 -0.6L1.4 2L2.5 0.9L4 2.4", d: [[1.6, -1.8, 0.65]] },
};

export const toolIcon = (id: string): string => {
  const ic = TOOL_ICONS[id];
  const dots = (ic.d ?? []).map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="currentColor"/>`).join("");
  return `<svg viewBox="-5 -5 10 10" aria-hidden="true"><path d="${ic.s}" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg>`;
};

/** The six branches of the services hub: left top, middle, bottom, then right top, middle, bottom. */
export const HUB: { id: string; tool: string; toolId: string }[] = [
  { id: "web", tool: "Websites", toolId: "websites" },
  { id: "systems", tool: "CRM", toolId: "crm" },
  { id: "software", tool: "Company apps", toolId: "apps" },
  { id: "ai", tool: "AI chat bots", toolId: "bots" },
  { id: "facebook", tool: "Ads", toolId: "ads" },
  { id: "instagram", tool: "Social posts", toolId: "posts" },
];
