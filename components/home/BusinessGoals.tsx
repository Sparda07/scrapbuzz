"use client";

// "What we do for your business": the owner picks what is holding the business back, in their own words, and the
// panel shows what it costs them today, what we build for it, and what changes. It moves on by itself while it is on
// screen, until the visitor touches it; with reduced motion it stays where it is.
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

export type Goal = {
  id: string;
  goal: string;
  service: string;
  today: string;
  build: string;
  gains: string[];
  with: string[];
  href: string;
  icon: string;
};

const STEP_MS = 7000;

export default function BusinessGoals({ goals }: { goals: Goal[] }) {
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(false);
  const [seen, setSeen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Only run the tour while the section is on screen, and never with reduced motion.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setAuto(true);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !seen) return;
    const t = window.setTimeout(() => setAt((i) => (i + 1) % goals.length), STEP_MS);
    return () => window.clearTimeout(t);
  }, [auto, seen, at, goals.length]);

  const choose = (i: number) => {
    setAuto(false);
    setAt(i);
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (e.key in keys) {
      e.preventDefault();
      const n = (i + keys[e.key] + goals.length) % goals.length;
      choose(n);
      tabs.current[n]?.focus();
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const n = e.key === "Home" ? 0 : goals.length - 1;
      choose(n);
      tabs.current[n]?.focus();
    }
  };

  const g = goals[at];
  const running = auto && seen;

  return (
    <div className="bg" ref={rootRef} onPointerDown={() => setAuto(false)}>
      <div className="bg-goals" role="tablist" aria-label="What is holding your business back?" aria-orientation="vertical">
        {goals.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`bg-tab-${x.id}`}
            aria-selected={i === at}
            aria-controls="bg-panel"
            tabIndex={i === at ? 0 : -1}
            className={i === at ? "bg-goal is-on" : "bg-goal"}
            onClick={() => choose(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="bg-goal-ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: x.icon }} />
            <span className="bg-goal-text">
              <b>{x.goal}</b>
              <small>{x.service}</small>
            </span>
            {/* how long until the tour moves on */}
            {i === at && running && <span key={`p-${at}`} className="bg-progress" style={{ "--ms": `${STEP_MS}ms` } as CSSProperties} aria-hidden="true" />}
          </button>
        ))}
      </div>

      <div className="bg-panel" id="bg-panel" role="tabpanel" aria-labelledby={`bg-tab-${g.id}`} aria-live={running ? "off" : "polite"}>
        <div className="bg-panel-in" key={g.id}>
          <div className="bg-row bg-today" style={{ "--k": 0 } as CSSProperties}>
            <span className="bg-label">Today</span>
            <p>{g.today}</p>
          </div>
          <div className="bg-row bg-build" style={{ "--k": 1 } as CSSProperties}>
            <span className="bg-label">What we build</span>
            <p>{g.build}</p>
          </div>
          <div className="bg-row" style={{ "--k": 2 } as CSSProperties}>
            <span className="bg-label">What changes for you</span>
            <ul className="bg-gains">
              {g.gains.map((t, i) => (
                <li key={t} style={{ "--k": 3 + i } as CSSProperties}>
                  <span className="bg-tick" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m3.5 8.5 3 3 6-7" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-foot" style={{ "--k": 6 } as CSSProperties}>
            <span className="bg-with">
              <span className="bg-label">Works with</span>
              {g.with.map((w) => (
                <span className="bg-chip" key={w}>
                  {w}
                </span>
              ))}
            </span>
            <a className="bg-link" href={g.href}>
              See a sample
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
