/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";

// The thing we build, running inside each card: a small, real-looking product for an example business.
// Every move is a CSS animation that starts when its card arrives (.spin-card.is-on), transform and opacity only.

const k = (n: number) => ({ "--k": n }) as CSSProperties;

const Check = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
const Heart = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
  </svg>
);
const Cursor = ({ cls }: { cls: string }) => (
  <svg className={`scr-cursor ${cls}`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 3l14 8-6 1.6L10 19z" />
  </svg>
);

/* ---------- a bakery website that builds itself, scrolls, and takes an order ---------- */
function WebScreen() {
  const items: [string, string][] = [
    ["/spin/croissant.jpg", "Almond croissant"],
    ["/spin/cob.jpg", "Country loaf"],
    ["/spin/bread.jpg", "Sourdough"],
  ];
  return (
    <div className="scr scr-web">
      <div className="sw-bar">
        <i className="sw-logo" />
        <b>Example Bakery</b>
        <span className="sw-links">
          <i />
          <i />
        </span>
        <span className="sw-cart">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 5h2l2 10h10l2-7H7.5M9 19.5h.01M17 19.5h.01" />
          </svg>
          <em>1</em>
        </span>
      </div>
      <div className="sw-scroll">
        <div className="sw-hero">
          <img src="/spin/bread.jpg" alt="" />
          <div className="sw-hero-copy">
            <b>Fresh bread, every morning.</b>
            <i className="sw-btn">Order for pickup</i>
          </div>
        </div>
        <p className="sw-h">Baked today</p>
        <div className="sw-grid">
          {items.map(([src, name], n) => (
            <div key={name} className="sw-item" style={k(n)}>
              <img src={src} alt="" />
              <b>{name}</b>
              <span className="sw-add">
                <i className="add">Add</i>
                <i className="added">
                  <Check />
                </i>
                {n === 0 && <Cursor cls="sw-cursor" />}
              </span>
            </div>
          ))}
        </div>
        <div className="sw-band">
          <b>Order before noon</b>
          <span>Collect after 4 pm</span>
        </div>
        <div className="sw-visit">
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2" />
            </svg>
            Open 7 am to 8 pm
          </span>
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
            </svg>
            Example Road
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- a CRM board: one lead walks from New to Won, sales grow, an invoice is paid ---------- */
function CrmScreen() {
  const bars = [0.35, 0.5, 0.42, 0.62, 0.7, 0.92];
  return (
    <div className="scr scr-crm">
      <div className="sc-head">
        <b>Leads</b>
        <span>This week</span>
      </div>
      <div className="sc-cols">
        {[
          ["New", ["Sample Clinic", "Demo Store"]],
          ["Talking", ["Test Studio"]],
          ["Won", ["Example Bakery"]],
        ].map(([col, cards]) => (
          <div key={col as string} className="sc-col">
            <em>{col as string}</em>
            {(cards as string[]).map((c) => (
              <span key={c} className="sc-card">
                {c}
              </span>
            ))}
          </div>
        ))}
        <span className="sc-card sc-mover">
          <b>Scooter service</b>
          <small>Saturday, 10 am</small>
        </span>
      </div>
      <div className="sc-chart">
        <em>Sales</em>
        <div className="sc-bars">
          {bars.map((h, n) => (
            <i key={n} style={{ "--h": h, "--k": n } as CSSProperties} />
          ))}
        </div>
      </div>
      <div className="scr-toast sc-toast">
        <Check />
        <span>
          <b>Invoice 1042 paid</b>
          <small>Brake pads and oil change</small>
        </span>
      </div>
    </div>
  );
}

/* ---------- a staff app: the morning's orders ticked off one by one ---------- */
function AppScreen() {
  const rows = ["Two flat whites, table 4", "Oat latte to go", "Espresso and a croissant", "Iced mocha, pickup"];
  return (
    <div className="scr scr-app">
      <div className="sa-head">
        <span>
          <b>Today&rsquo;s orders</b>
          <small>Morning shift</small>
        </span>
        <span className="sa-ring">
          <Check />
        </span>
      </div>
      <span className="sa-prog">
        <i />
      </span>
      <ul className="sa-list">
        {rows.map((r, n) => (
          <li key={r} style={k(n)}>
            <span className="sa-box">
              <Check />
            </span>
            <span className="sa-text">{r}</span>
            <span className="sa-strike" />
          </li>
        ))}
      </ul>
      <div className="scr-toast sa-toast">
        <img src="/spin/beans.jpg" alt="" />
        <span>
          <b>Beans running low</b>
          <small>Reorder sent to the supplier</small>
        </span>
      </div>
    </div>
  );
}

/* ---------- an AI assistant on the shop's site, taking a cake order at midnight ---------- */
function AiScreen() {
  return (
    <div className="scr scr-ai">
      <div className="sai-head">
        <i className="sai-avatar">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
          </svg>
        </i>
        <span>
          <b>Example Bakery</b>
          <small>Assistant, answers any time</small>
        </span>
      </div>
      <div className="sai-log">
        <p className="sai-msg you" style={k(0)}>
          Can I order a cake for Friday?
        </p>
        <div className="sai-slot">
          <p className="sai-typing">
            <i />
            <i />
            <i />
          </p>
          <p className="sai-msg bot" style={k(1)}>
            Yes! What size, and what name on top?
          </p>
        </div>
        <p className="sai-msg you" style={k(2)}>
          Medium, for Mina
        </p>
        <div className="sai-msg bot sai-card" style={k(3)}>
          <Check />
          <span>
            <b>Order sent to the team</b>
            <small>Medium cake, Friday after 4 pm</small>
          </span>
        </div>
      </div>
      <div className="sai-input">
        <span>Type a message</span>
        <i>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12l16-8-6 16-3-7z" />
          </svg>
        </i>
      </div>
    </div>
  );
}

/* ---------- a shop's Instagram: a post gets its likes, then the feed moves on to a reel ---------- */
function SocialScreen() {
  return (
    <div className="scr scr-social">
      <div className="sso-top">
        <b>example.boutique</b>
        <span className="sso-pill">Scheduled, Fri 7 pm</span>
      </div>
      <div className="sso-feed">
        <div className="sso-post">
          <div className="sso-who">
            <i />
            <b>example.boutique</b>
          </div>
          <div className="sso-photo">
            <img src="/spin/hangers.jpg" alt="" />
            <span className="sso-burst">
              <Heart />
            </span>
            {[0, 1, 2, 3].map((n) => (
              <span key={n} className="sso-float" style={{ "--k": n, "--x": `${(n % 2 ? 1 : -1) * (10 + n * 8)}px` } as CSSProperties}>
                <Heart />
              </span>
            ))}
          </div>
          <div className="sso-actions">
            <span className="sso-like">
              <Heart />
              <Heart />
            </span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 5h16v11H9l-5 4z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12l16-8-6 16-3-7z" />
            </svg>
          </div>
          <p className="sso-cap">
            <b>New in:</b> hand-embroidered hangers
          </p>
        </div>
        <div className="sso-post sso-reel">
          <div className="sso-photo">
            <img src="/spin/silk.jpg" alt="" />
            <span className="sso-play">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="sso-progress">
              <i />
            </span>
          </div>
          <p className="sso-cap">
            <b>Reel:</b> the silk wall, in every colour
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SpinScreen({ id }: { id: string }) {
  if (id === "web") return <WebScreen />;
  if (id === "crm") return <CrmScreen />;
  if (id === "apps") return <AppScreen />;
  if (id === "ai") return <AiScreen />;
  return <SocialScreen />;
}
