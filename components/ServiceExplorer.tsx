"use client";

// The five services as a lit row. Picking one turns the row into a list beside a large preview: the picked card on
// top, the rest under it in their usual order, and on the right what that service looks like when we build it,
// both the side customers see and the side the owner runs it from. The move between the two layouts is a view
// transition (each card keeps its own name, so the browser morphs it into place); browsers without it simply switch.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { flushSync } from "react-dom";
import ServicePreview, { type View } from "./ServicePreviews";

export type ExplorerService = { id: string; name: string; line: string; icon: string; front: string; back: string };

const CREDITS: [string, string][] = [
  ["Anasuyas", "https://commons.wikimedia.org/wiki/File:Sourdough_bread.jpg"],
  ["Andy Li", "https://commons.wikimedia.org/wiki/File:Almond_croissant_-_Workshop_Coffee_Lab_2025-06-27.jpg"],
  ["Fæ", "https://commons.wikimedia.org/wiki/File:Home_made_sourdough_cob.jpg"],
  ["Tess Mattew", "https://commons.wikimedia.org/wiki/File:2020.05.30_Vintage_Embroidered_Hangers_from_Germany.jpg"],
  ["Smriti tripathi", "https://commons.wikimedia.org/wiki/File:Indian-dupioni-silk-fabrics.JPG"],
];

type VT = { startViewTransition?: (cb: () => void) => unknown };

export default function ServiceExplorer({ services }: { services: ExplorerService[] }) {
  const [sel, setSel] = useState<string | null>(null);
  const [view, setView] = useState<View>("front");
  const [replay, setReplay] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Swap layouts inside a view transition when the browser has one and motion is welcome.
  const morph = (change: () => void) => {
    const doc = document as Document & VT;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || still) {
      change();
      return;
    }
    doc.startViewTransition(() => flushSync(change));
  };

  const pick = (id: string) => {
    if (id === sel) return;
    const opening = sel === null;
    rootRef.current?.querySelectorAll(".is-near").forEach((c) => c.classList.remove("is-near"));
    morph(() => {
      setSel(id);
      setView("front");
      setReplay((r) => r + 1);
    });
    // on a phone the preview sits under the list: bring it into view once it opens
    if (opening && matchMedia("(max-width: 60rem)").matches) {
      window.setTimeout(() => stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 520);
    }
  };
  const close = () => morph(() => setSel(null));

  // A link such as /services?s=crm (from the footer) opens that service's sample straight away.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("s");
    if (!id || !services.some((s) => s.id === id)) return;
    setSel(id);
    window.setTimeout(() => rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
  }, [services]);

  useEffect(() => {
    if (!sel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  // Hover lighting only where a pointer can hover; on touch a tap would leave the card under the finger lit.
  const [canHover, setCanHover] = useState(false);
  useEffect(() => setCanHover(matchMedia("(hover: hover)").matches), []);

  // Touch screens have no hover: in the row, light the card in the middle band of the screen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.target.classList.toggle("is-near", e.isIntersecting && !root.classList.contains("is-open"));
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    root.querySelectorAll(".sg-card").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  // The bright spot leans toward the pointer; one write per frame at most.
  const frame = useRef(0);
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "touch") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
    });
  };

  const current = services.find((s) => s.id === sel);
  const order = current ? [current, ...services.filter((s) => s.id !== sel)] : services;

  return (
    <div className={`sx${sel ? " is-open" : ""}${canHover ? " can-hover" : ""}`} ref={rootRef}>
      <ul className="sg-list sx-list">
        {order.map((s) => (
          <li key={s.id} style={{ viewTransitionName: `sx-${s.id}` } as CSSProperties}>
            <button
              type="button"
              className={`sg-card sg-${s.id}${s.id === sel ? " is-sel" : ""}`}
              aria-pressed={s.id === sel}
              aria-controls="sx-stage"
              onClick={() => pick(s.id)}
              onPointerMove={onMove}
            >
              <span className="sg-glow" aria-hidden="true">
                <span className="sg-blob b1" />
                <span className="sg-blob b2" />
                <span className="sg-blob b3" />
                <span className="sg-spot" />
              </span>
              <span className="sg-top">
                <span className="sg-name">{s.name}</span>
                <span className="sg-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.icon }} />
              </span>
              <span className="sg-bottom">
                <span className="sg-line">{s.line}</span>
                <span className="sg-ask">
                  {s.id === sel ? "Showing a sample" : "See a sample"}
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div className={`sx-stage sg-${current.id}`} id="sx-stage" ref={stageRef} style={{ viewTransitionName: "sx-stage" } as CSSProperties}>
          <div className="sx-bar">
            <div className="sx-tabs" role="tablist" aria-label={`${current.name} sample`}>
              {(["front", "back"] as View[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  aria-selected={view === v}
                  className="sx-tab"
                  onClick={() => {
                    setView(v);
                    setReplay((r) => r + 1);
                  }}
                >
                  {v === "front" ? current.front : current.back}
                </button>
              ))}
            </div>
            <a className="sx-cta" href="/contact">
              Start yours
            </a>
            <button type="button" className="sx-close" onClick={close} aria-label="Close the sample and show all services">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div className="sx-screen" role="tabpanel" aria-label={view === "front" ? current.front : current.back}>
            <ServicePreview key={`${current.id}-${view}-${replay}`} id={current.id} view={view} />
          </div>
          <p className="spin-note sx-note">
            Sample screens for example businesses. Photos via Wikimedia Commons:{" "}
            {CREDITS.map(([who, url], i) => (
              <span key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {who}
                </a>
                {i < CREDITS.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      )}
    </div>
  );
}
