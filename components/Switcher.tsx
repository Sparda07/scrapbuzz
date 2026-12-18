"use client";

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";

type Tab = { id: string; label: string; title: string; line: string; icon: string };

export default function Switcher({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const n = tabs.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (active + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  const t = tabs[active];
  return (
    <div className="switcher">
      <div className="tabs" role="tablist" aria-label="Services" onKeyDown={onKey}>
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${tab.id}`}
            tabIndex={i === active ? 0 : -1}
            className="tab"
            onClick={() => setActive(i)}
          >
            <span className="tab-ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tab.icon }} />
            {tab.label}
          </button>
        ))}
      </div>
      <div
        className="panel"
        role="tabpanel"
        id={`panel-${t.id}`}
        aria-labelledby={`tab-${t.id}`}
        key={t.id}
      >
        <div className="panel-copy">
          <h3>{t.title}</h3>
          <p>{t.line}</p>
          <a className="text-link" href="/contact">
            Ask about {t.label.toLowerCase()}
          </a>
        </div>
        <div className="panel-demo">
          {t.id === "web" && <WebDemo />}
          {t.id === "crm" && <CrmDemo />}
          {t.id === "apps" && <AppDemo />}
          {t.id === "ai" && <ChatDemo />}
          {t.id === "social" && <SocialDemo />}
          <p className="demo-note">{NOTES[t.id]}</p>
        </div>
      </div>
    </div>
  );
}

const NOTES: Record<string, string> = {
  web: "A sample site for an example business. Switch the screen size to see it rearrange.",
  crm: "Sample leads. Move one along to see the board update.",
  apps: "A sample staff app. Tick off an order.",
  ai: "A scripted demo with sample answers. Ask one of the questions.",
  social: "A sample week of posts. Approve one to schedule it.",
};

/* ---------- Websites ---------- */
function WebDemo() {
  const [phone, setPhone] = useState(false);
  return (
    <div className="demo">
      <div className="seg" role="group" aria-label="Screen size">
        <button type="button" aria-pressed={!phone} onClick={() => setPhone(false)}>
          Desktop
        </button>
        <button type="button" aria-pressed={phone} onClick={() => setPhone(true)}>
          Phone
        </button>
      </div>
      <div className={`site-sample${phone ? " is-phone" : ""}`}>
        <div className="ss-bar">
          <b>Example Bakery</b>
          <span className="ss-links">
            <span>Menu</span>
            <span>Order</span>
            <span>Visit</span>
          </span>
          <span className="ss-btn">Order now</span>
        </div>
        <div className="ss-hero">
          <b>Fresh bread, baked every morning.</b>
          <span>Order before noon, collect after four.</span>
        </div>
        <div className="ss-grid">
          {["Sourdough", "Seed loaf", "Cinnamon bun"].map((p, i) => (
            <div key={p} className="ss-item">
              <i style={{ ["--tone" as string]: i }} />
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- CRM ---------- */
const STAGES = ["New", "Talking", "Won"] as const;
type Lead = { id: number; name: string; need: string; stage: number };

function CrmDemo() {
  const [leads, setLeads] = useState<Lead[]>([
    { id: 1, name: "Example Bakery", need: "Website", stage: 0 },
    { id: 2, name: "Sample Clinic", need: "Booking system", stage: 0 },
    { id: 3, name: "Demo Store", need: "Online store", stage: 1 },
    { id: 4, name: "Test Studio", need: "AI chat bot", stage: 2 },
  ]);
  const boxes = useRef(new Map<number, DOMRect>());
  const nodes = useRef(new Map<number, HTMLElement>());

  // FLIP: remember where each card was, then glide it from there to its new place.
  const move = (id: number) => {
    nodes.current.forEach((el, k) => boxes.current.set(k, el.getBoundingClientRect()));
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, stage: Math.min(l.stage + 1, 2) } : l)));
  };
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    nodes.current.forEach((el, k) => {
      const a = boxes.current.get(k);
      if (!a) return;
      const b = el.getBoundingClientRect();
      const dx = a.left - b.left,
        dy = a.top - b.top;
      if (dx || dy)
        el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], {
          duration: 380,
          easing: "cubic-bezier(.22, 1, .36, 1)",
        });
    });
    boxes.current.clear();
  }, [leads]);

  return (
    <div className="demo crm">
      {STAGES.map((s, si) => {
        const list = leads.filter((l) => l.stage === si);
        return (
          <div key={s} className="crm-col">
            <div className="crm-head">
              <span>{s}</span>
              <span className="num">{list.length}</span>
            </div>
            {list.map((l) => (
              <div
                key={l.id}
                className="crm-card"
                ref={(el) => {
                  if (el) nodes.current.set(l.id, el);
                  else nodes.current.delete(l.id);
                }}
              >
                <b>{l.name}</b>
                <span>{l.need}</span>
                {si < 2 && (
                  <button type="button" className="mini" onClick={() => move(l.id)}>
                    Move to {STAGES[si + 1]}
                  </button>
                )}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Company apps ---------- */
function AppDemo() {
  const [done, setDone] = useState<Record<number, boolean>>({ 2: true });
  const orders = [
    "Order 1041, two cakes, pickup at 3",
    "Order 1042, delivery to Example Road",
    "Order 1043, bread box for an office",
    "Order 1044, birthday cake, name on top",
  ];
  const count = Object.values(done).filter(Boolean).length;
  return (
    <div className="demo app">
      <div className="app-head">
        <b>Today&rsquo;s orders</b>
        <span className="num">
          {count} of {orders.length} done
        </span>
      </div>
      <ul className="app-list">
        {orders.map((o, i) => (
          <li key={o}>
            <label className={done[i] ? "is-done" : ""}>
              <input type="checkbox" checked={!!done[i]} onChange={() => setDone((d) => ({ ...d, [i]: !d[i] }))} />
              <span>{o}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- AI chat bot ---------- */
const QA: [string, string][] = [
  ["Are you open on Friday?", "Yes. On Fridays we open at 3 pm and close at 10 pm."],
  ["Do you deliver?", "We deliver within the city. Add your address at checkout to see the fee."],
  ["Can I order a custom cake?", "Yes. Tell me the date and size, and I will pass it to the team."],
];
type Msg = { who: "you" | "bot"; text: string };

function ChatDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([{ who: "bot", text: "Hi, this is Example Bakery. What can I help with?" }]);
  const [typing, setTyping] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const list = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [msgs, typing]);
  useLayoutEffect(() => () => window.clearTimeout(timer.current), []);

  const ask = (q: string, a: string) => {
    window.clearTimeout(timer.current);
    setMsgs((m) => [...m, { who: "you", text: q }]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { who: "bot", text: a }]);
    }, 900);
  };
  return (
    <div className="demo chat">
      <div className="chat-log" ref={list} aria-live="polite">
        {msgs.map((m, i) => (
          <p key={i} className={`bubble ${m.who}`}>
            {m.text}
          </p>
        ))}
        {typing && <p className="bubble bot typing">Typing&hellip;</p>}
      </div>
      <div className="chat-asks">
        {QA.map(([q, a]) => (
          <button key={q} type="button" className="chip" onClick={() => ask(q, a)} disabled={typing}>
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Social marketing ---------- */
type Post = { day: string; ch: "Facebook" | "Instagram"; what: string; ok: boolean };
function SocialDemo() {
  const [posts, setPosts] = useState<Post[]>([
    { day: "Mon", ch: "Instagram", what: "Reel: shaping the morning loaves", ok: true },
    { day: "Tue", ch: "Facebook", what: "Post: new seed loaf this week", ok: true },
    { day: "Thu", ch: "Instagram", what: "Story: order before noon", ok: false },
    { day: "Sat", ch: "Facebook", what: "Ad: weekend cake orders", ok: false },
  ]);
  return (
    <div className="demo social">
      <table>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Channel</th>
            <th scope="col">Post</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((p, i) => (
            <tr key={p.what}>
              <td>{p.day}</td>
              <td>{p.ch}</td>
              <td>{p.what}</td>
              <td>
                {p.ok ? (
                  <span className="status">Scheduled</span>
                ) : (
                  <button
                    type="button"
                    className="mini"
                    onClick={() => setPosts((ps) => ps.map((x, k) => (k === i ? { ...x, ok: true } : x)))}
                  >
                    Approve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export type { Tab };
