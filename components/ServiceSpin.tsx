"use client";

import SpinScreen from "./SpinScreens";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";

export type SpinService = { id: string; label: string; line: string; word: string; icon: string };

const HOLD = 6800; // how long each card stays before it turns

// Two small notes float outside each card, at their own depth, so they move apart from it as it turns.
const CHIPS: Record<string, { pos: string; z: number; badge?: string; body: ReactNode }[]> = {
  web: [
    { pos: "tl", z: 90, badge: "lock", body: <><b>Secure checkout</b><span>SSL from day one</span></> },
    { pos: "br", z: 120, badge: "phone", body: <><b>Works on every phone</b><span>Drawn mobile first</span></> },
  ],
  crm: [
    { pos: "tl", z: 90, badge: "user", body: <><b>New booking</b><span>Scooter service, Saturday</span></> },
    { pos: "br", z: 120, badge: "bell", body: <><b>Call back tomorrow</b><span>Bike ready for pickup</span></> },
  ],
  apps: [
    { pos: "tl", z: 90, badge: "clock", body: <><b>Morning shift</b><span>Starts at 7 am</span></> },
    { pos: "br", z: 120, badge: "check", body: <><b>Built for your team</b><span>Phone, tablet or till</span></> },
  ],
  ai: [
    { pos: "tl", z: 90, badge: "spark", body: <><b>Answered at 11:48 pm</b><span>While the shop was closed</span></> },
    { pos: "br", z: 120, badge: "send", body: <><b>Knows your menu</b><span>Prices, hours, delivery</span></> },
  ],
  social: [
    { pos: "tl", z: 90, badge: "calendar", body: <><b>Planned for the month</b><span>Posts, reels and stories</span></> },
    { pos: "br", z: 120, badge: "megaphone", body: <><b>Weekend ad is live</b><span>Facebook and Instagram</span></> },
  ],
};

// every photograph is credited on the page (Wikimedia Commons)
const CREDITS: [string, string][] = [
  ["Anasuyas", "https://commons.wikimedia.org/wiki/File:Sourdough_bread.jpg"],
  ["Andy Li", "https://commons.wikimedia.org/wiki/File:Almond_croissant_-_Workshop_Coffee_Lab_2025-06-27.jpg"],
  ["Fæ", "https://commons.wikimedia.org/wiki/File:Home_made_sourdough_cob.jpg"],
  ["Jameswasswa", "https://commons.wikimedia.org/wiki/File:Cooling_time_for_coffee.jpg"],
  ["Tess Mattew", "https://commons.wikimedia.org/wiki/File:2020.05.30_Vintage_Embroidered_Hangers_from_Germany.jpg"],
  ["Smriti tripathi", "https://commons.wikimedia.org/wiki/File:Indian-dupioni-silk-fabrics.JPG"],
];

const BADGES: Record<string, string> = {
  lock: "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z",
  phone: "M8 3h8v18H8zM11 18h2",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  check: "M5 12.5l4.5 4.5L19 7.5",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  spark: "M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3",
  send: "M4 12l16-8-6 16-3-7z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  megaphone: "M4 10v4h3l7 4V6L7 10zM17 9a3 3 0 0 1 0 6",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
};

export default function ServiceSpin({ services }: { services: SpinService[] }) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  // the first card only turns in once the section is on screen, so its story plays where it can be seen
  const [started, setStarted] = useState(false);
  const [still, setStill] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = services.length;

  const go = (i: number) => {
    if (i === active) return;
    setPrev(active);
    setActive(i);
  };

  // reduced motion: no turning and no autoplay; the list still switches the card
  useEffect(() => setStill(matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  // only run while the section is on screen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setSeen(e.isIntersecting);
        if (e.isIntersecting) setStarted(true);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = seen && !paused && !still;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => {
      setPrev(active);
      setActive((a) => (a + 1) % n);
    }, HOLD);
    return () => window.clearTimeout(t);
  }, [running, active, n]);

  const onKey = (e: KeyboardEvent) => {
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    go(next);
    refs.current[next]?.focus();
  };

  return (
    <div
      ref={root}
      className={`spin${running ? " is-running" : ""}`}
      style={{ "--hold": `${HOLD}ms` } as CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="spin-list" role="tablist" aria-label="Services" aria-orientation="vertical" onKeyDown={onKey}>
        {services.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`spin-tab-${s.id}`}
            aria-selected={i === active}
            aria-controls="spin-stage"
            tabIndex={i === active ? 0 : -1}
            className="spin-tab"
            onClick={() => go(i)}
          >
            <span className="spin-tab-head">
              <span className="spin-tab-ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.icon }} />
              {s.label}
            </span>
            <span className="spin-tab-line">{s.line}</span>
            <span className="spin-bar" aria-hidden="true">
              <i key={i === active ? `on-${active}` : "off"} />
            </span>
          </button>
        ))}
        <a className="text-link spin-ask" href="/contact">
          Ask about {services[active].label.replace(/^[A-Z][a-z]/, (m) => m.toLowerCase())}
        </a>
      </div>

      <div className="spin-right">
      <div className="spin-stage" id="spin-stage" role="tabpanel" aria-labelledby={`spin-tab-${services[active].id}`}>
        {services.map((s, i) => (
          <div key={s.id} className={`spin-wash w-${s.id}${i === active ? " is-on" : ""}`} aria-hidden="true" />
        ))}
        <div className="spin-fit">
        <div className="spin-scene">
          {services.map((s, i) => {
            const state = i === active && (started || still) ? "is-on" : i === prev ? "is-out" : "";
            return (
              <div key={s.id} className={`spin-card c-${s.id} ${state}`} aria-hidden={i !== active}>
                <div className="spin-face">
                  <span className="spin-word top">
                    <span className="spin-word-ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.icon }} />
                    Your {s.word}
                  </span>
                  <SpinScreen id={s.id} />
                </div>
                {CHIPS[s.id].map((c, k) => (
                  <div
                    key={k}
                    className={`spin-chip at-${c.pos}`}
                    style={{ "--z": `${c.z}px`, "--k": k } as CSSProperties}
                  >
                    {c.badge && (
                      <span className="spin-badge">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d={BADGES[c.badge]} />
                        </svg>
                      </span>
                    )}
                    {c.body}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
        </div>
      </div>
      <p className="spin-note">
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
    </div>
  );
}
