import type { CSSProperties } from "react";
import { icon } from "@/lib/brand";
import Ic from "./Ic";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* ---------- 1. Services: a bento of three, each card the service at work ---------- */

export function ServiceCards() {
  return (
    <section className="band" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="svc-head rv">
          <h2 id="services-title">Your website, your system, your marketing. One team.</h2>
          <p>
            Most new businesses juggle a web designer, a software firm and a social media agency. We build all three, and
            they work together from the first day.
          </p>
        </div>

        <div className="svc">
          <article className="svc-card svc-web rv" style={d(0)}>
            <div className="svc-copy">
              <span className="svc-key" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon("web") }} />
              <h3>Websites that sell</h3>
              <p>Designed for phones first, secured from launch, with an AI assistant that answers your customers.</p>
            </div>
            <div className="mock mock-site" aria-hidden="true">
              <div className="ms-bar">
                <span className="ms-logo" />
                <span className="ms-links">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ms-lock">
                  <Ic name="lock" />
                  Secure
                </span>
              </div>
              <div className="ms-hero">
                <span className="ms-h" />
                <span className="ms-h short" />
                <span className="ms-btn" />
              </div>
              <div className="ms-grid">
                <i />
                <i />
                <i />
              </div>
              <div className="ms-chat">
                <span className="bubble them">Do you deliver today?</span>
                <span className="bubble us">
                  <Ic name="spark" />
                  Yes, orders before 6 pm go out today.
                </span>
              </div>
            </div>
          </article>

          <article className="svc-card svc-erp rv" style={d(120)}>
            <div className="svc-copy">
              <span className="svc-key" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon("systems") }} />
              <h3>CRM and ERP, built to fit</h3>
              <p>Leads, orders, stock, invoices and staff in one system, shaped around how you already work.</p>
            </div>
            <div className="mock mock-erp" aria-hidden="true">
              {[
                ["#1042", "Helmet, full face", "Invoiced", "ok"],
                ["#1043", "Chain lube x 3", "Packing", "go"],
                ["#1044", "Service booking", "New lead", "new"],
              ].map(([id, what, state, tone]) => (
                <p className="me-row" key={id}>
                  <span className="me-id">{id}</span>
                  <span className="me-what">{what}</span>
                  <span className={`me-state ${tone}`}>{state}</span>
                </p>
              ))}
              <p className="me-stock">
                <Ic name="box" />
                <span>
                  Gloves, size M <em>running low</em>
                </span>
                <span className="me-reorder">Reorder</span>
              </p>
            </div>
          </article>

          <article className="svc-card svc-social rv" style={d(240)}>
            <div className="svc-copy">
              <span className="svc-key" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon("instagram") }} />
              <h3>Social marketing, end to end</h3>
              <p>Content, design, posting and ads for Facebook and Instagram, with a plain report every month.</p>
            </div>
            <div className="mock mock-month" aria-hidden="true">
              <div className="mm-days">
                {["M", "T", "W", "T", "F", "S", "S"].map((x, i) => (
                  <em key={i}>{x}</em>
                ))}
              </div>
              <div className="mm-grid">
                {Array.from({ length: 28 }, (_, i) => {
                  const kind = [0, 4, 9, 11, 16, 18, 23, 25].includes(i)
                    ? "post"
                    : [5, 12, 19].includes(i)
                      ? "ad"
                      : i === 27
                        ? "report"
                        : "";
                  return (
                    <span key={i} className={kind ? `mm-cell ${kind}` : "mm-cell"} style={{ "--i": i } as CSSProperties}>
                      {kind === "ad" && <Ic name="megaphone" />}
                      {kind === "report" && <Ic name="chart" />}
                    </span>
                  );
                })}
              </div>
              <p className="mm-legend">
                <span>
                  <i className="post" />
                  Posts and reels
                </span>
                <span>
                  <i className="ad" />
                  Ads
                </span>
                <span>
                  <i className="report" />
                  Monthly report
                </span>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Modules: a keyboard of everything a business runs on; tilted, it lays flat as you scroll ---------- */

const MODULES: [string, string][][] = [
  [["globe", "Website"], ["store", "Online store"], ["calendar", "Bookings"], ["card", "Payments"], ["users", "Customers"], ["funnel", "Leads"], ["cart", "Orders"]],
  [["invoice", "Invoices"], ["box", "Inventory"], ["truck", "Delivery"], ["stack", "Purchasing"], ["badge", "Staff"], ["wallet", "Payroll"]],
  [["clock", "Attendance"], ["chart", "Reports"], ["panel", "Admin panel"], ["bot", "AI chat bot"], ["chat", "WhatsApp"], ["thumb", "Facebook"], ["camera", "Instagram"]],
  [["megaphone", "Ads"], ["mail", "Email"], ["search", "Search"], ["pulse", "Analytics"]],
];
// keys that light in turn, as if someone is typing the business together
// rows sit on a 16-column grid, each key two columns wide, offset like a real keyboard
const ROW_START = [2, 3, 2, 5];
const LIT = ["Website", "Orders", "Inventory", "Payroll", "AI chat bot", "Instagram", "Analytics"];

export function ModuleBoard() {
  return (
    <section className="band modules" aria-labelledby="modules-title">
      <div className="container">
        <div className="svc-head rv">
          <h2 id="modules-title">Whatever your business runs on, we build it in.</h2>
          <p>
            Start with a website and add modules as you grow. Every piece shares the same customers, orders and stock, so
            nothing is typed twice.
          </p>
        </div>
      </div>
      <div className="keys-wrap" data-scroll="0.35">
        <ul className="keys" aria-label="Modules we build">
          {MODULES.flatMap((row, r) =>
            row.map(([ic, name], c) => {
              const k = LIT.indexOf(name);
              return (
                <li
                  key={name}
                  className={k >= 0 ? "key is-lit" : "key"}
                  style={{ "--row": r + 1, "--col": ROW_START[r] + c * 2, "--k": Math.max(k, 0) } as CSSProperties}
                >
                  <Ic name={ic} />
                  {name}
                </li>
              );
            }),
          )}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 3. One statement that lights up word by word as you read down ---------- */

const STATEMENT =
  "A new business is a hundred small parts: a page, a price list, a reply at midnight, a post on Friday. We take the scraps and build them into one system that keeps working while you sell.";

export function Statement() {
  const words = STATEMENT.split(" ");
  const hot = words.findIndex((w, i) => w === "one" && words[i + 1] === "system");
  return (
    <section className="band statement-band" aria-label="What we do">
      <div className="container statement-grid">
        <span className="statement-mark" aria-hidden="true">
          <Ic name="bolt" />
        </span>
        <p className="read" data-scroll="0.15" style={{ "--n": words.length } as CSSProperties}>
          {words.map((w, i) => (
            <span key={i} className={i === hot || i === hot + 1 ? "hot" : undefined} style={{ "--i": i } as CSSProperties}>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ---------- 4. How we build a website: the promise on the left, four working tiles on the right ---------- */

export function WebsiteBuild() {
  return (
    <section className="band build" id="websites" aria-labelledby="build-web-title">
      <div className="container build-grid">
        <div className="build-copy rv">
          <h2 id="build-web-title">Every website we ship is secure, fast and ready for AI.</h2>
          <p>We design it, build it, host it and look after it, so you never have to think about the parts.</p>
          <ul className="promises" aria-label="Included with every website">
            {["SSL on every site", "Daily backups", "Mobile first", "Search ready", "You own the code"].map((t) => (
              <li key={t}>
                <Ic name="check" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="pillars">
          <div className="pillar rv" style={d(0)}>
            <div className="pv pv-shield" aria-hidden="true">
              <span className="pv-ring" />
              <span className="pv-ring r2" />
              <Ic name="shield" />
            </div>
            <h3>Secure from day one</h3>
            <p>SSL, a firewall, daily backups and spam-proof forms.</p>
          </div>
          <div className="pillar rv" style={d(100)}>
            <div className="pv pv-layout" aria-hidden="true">
              <i className="l1" />
              <i className="l2" />
              <i className="l3" />
              <i className="l4" />
            </div>
            <h3>Designed, not templated</h3>
            <p>Drawn for your brand, tested on real phones first.</p>
          </div>
          <div className="pillar rv" style={d(200)}>
            <div className="pv pv-ai" aria-hidden="true">
              <span className="b1">Is it in stock?</span>
              <span className="b2">
                <Ic name="spark" />
                Yes, 4 left in black.
              </span>
            </div>
            <h3>AI that knows your shop</h3>
            <p>An assistant trained on your products, prices and hours.</p>
          </div>
          <div className="pillar rv" style={d(300)}>
            <div className="pv pv-speed" aria-hidden="true">
              <span className="track">
                <i />
              </span>
              <Ic name="bolt" />
            </div>
            <h3>Fast on a slow network</h3>
            <p>Light pages, small images, search-ready code.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Social marketing: five steps on one line that fills as you scroll ---------- */

const STEPS: [string, string, string][] = [
  ["calendar", "Plan", "We agree the month with you: offers, dates and what to say."],
  ["spark", "Create", "Posts, reels and captions, designed in your brand."],
  ["thumb", "Publish", "On Facebook and Instagram, on time, every week."],
  ["megaphone", "Boost", "Ads aimed at the people most likely to buy."],
  ["chart", "Report", "A plain note on what worked, and what we change next."],
];

export function SocialPlan() {
  return (
    <section className="band social-plan" id="social" aria-labelledby="social-title">
      <div className="container">
        <div className="svc-head rv">
          <h2 id="social-title">From an idea to a customer, every month.</h2>
        </div>
        <div className="steps-wrap" data-scroll="0.45">
          <span className="steps-line" aria-hidden="true">
            <i />
          </span>
          <ol className="steps">
            {STEPS.map(([ic, name, line], i) => (
              <li key={name} className="step" style={{ "--i": i } as CSSProperties}>
                <span className="step-dot" aria-hidden="true">
                  <Ic name={ic} />
                </span>
                <h3>{name}</h3>
                <p>{line}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Clients: a slow strip of the businesses we have built for; each name opens their live site ---------- */

// Real clients only. Add a name here when a client agrees to be listed.
const CLIENTS: { name: string; url: string; icon: string }[] = [
  { name: "PitStop 1216", url: "https://pitstop1216.com/", icon: "wrench" },
];

export function ClientStory() {
  // the strip needs enough names to fill a wide screen; the set repeats, and the second half makes the loop seamless
  const reps = Math.max(1, Math.ceil(6 / CLIENTS.length));
  const set = Array.from({ length: reps }, () => CLIENTS).flat();
  const half = (copy: number) =>
    set.map((c, i) => {
      const first = copy === 0 && i < CLIENTS.length;
      return (
        <li key={`${copy}-${i}`} aria-hidden={first ? undefined : true}>
          <a href={c.url} target="_blank" rel="noopener noreferrer" tabIndex={first ? undefined : -1} className="client">
            <Ic name={c.icon} />
            {c.name}
          </a>
        </li>
      );
    });
  return (
    <section className="band clients" id="clients" aria-labelledby="clients-title">
      <div className="container">
        <p id="clients-title" className="clients-line rv">
          Businesses already running on what we built
        </p>
      </div>
      <div className="marquee rv" style={{ "--n": set.length } as CSSProperties}>
        <ul className="marquee-track" aria-label="Our clients">
          {half(0)}
          {half(1)}
        </ul>
      </div>
    </section>
  );
}
