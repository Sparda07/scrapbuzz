// What a customer of ours would get, for each service: the side their customers see ("front") and the side they run
// the business from ("back"). Sample screens for example businesses; every number and name here is a sample.
// No hooks: the parent remounts a preview (by key) to replay its motion.
import type { CSSProperties, ReactNode } from "react";

export type View = "front" | "back";
const k = (n: number, extra?: CSSProperties) => ({ "--k": n, ...extra }) as CSSProperties;

const I: Record<string, string> = {
  check: "M5 12.5l4.2 4.2L19 7",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z",
  cloud: "M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z",
  bolt: "M13 3 5 14h6l-1 7 8-11h-6z",
  cart: "M4 5h2l2 10h9l2-7H7M10 20h.01M17 20h.01",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  chat: "M4 5h16v11H9l-5 4z",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  send: "M4 12 20 4l-6 16-3-7z",
  doc: "M7 3h7l4 4v14H7zM14 3v4h4",
  box: "M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9",
  clock: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
  phone: "M8 3h8v18H8zM11 18h2",
  person: "M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 20a6 6 0 0 1 12 0",
  play: "M8 5v14l11-7z",
};
function Ic({ n, s = 16 }: { n: string; s?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={I[n]} />
    </svg>
  );
}
function Chip({ tone = "ok", children }: { tone?: "ok" | "new" | "warn" | "soft"; children: ReactNode }) {
  return <span className={`sxp-chip is-${tone}`}>{children}</span>;
}

/* ---------------- Websites ---------------- */
function WebFront() {
  return (
    <div className="sxp sxp-light sxp-site">
      <header className="sxp-sitebar sxp-in" style={k(0)}>
        <span className="sxp-brand">
          <i />
          Example Bakery
        </span>
        <nav>
          <span>Menu</span>
          <span>Order</span>
          <span>Visit</span>
        </nav>
        <span className="sxp-cart">
          <Ic n="cart" />
          <em>1</em>
        </span>
      </header>
      <div className="sxp-scroll">
        <section className="sxp-hero">
          <div className="sxp-hero-copy">
            <h4 className="sxp-in" style={k(1)}>Fresh bread, every morning.</h4>
            <p className="sxp-in" style={k(2)}>Order before noon and collect after 4 pm, or have it brought to your door.</p>
            <div className="sxp-in sxp-btns" style={k(3)}>
              <span className="sxp-btn">Order now</span>
              <span className="sxp-btn is-ghost">See the menu</span>
            </div>
          </div>
          <div className="sxp-hero-img sxp-zoom" style={k(2)}>
            <img src="/spin/bread.jpg" alt="" />
            <span className="sxp-float">
              <Ic n="clock" s={14} />
              Baked today at 6 am
            </span>
          </div>
        </section>
        <h5 className="sxp-in" style={k(5)}>Today&apos;s bakes</h5>
        <div className="sxp-goods">
          {[
            ["croissant", "Almond croissant", "Tk 140"],
            ["cob", "Country loaf", "Tk 260"],
            ["bread", "Sourdough", "Tk 320"],
          ].map(([img, name, price], i) => (
            <div className="sxp-good sxp-in" style={k(6 + i)} key={img}>
              <img src={`/spin/${img}.jpg`} alt="" />
              <b>{name}</b>
              <span>{price}</span>
              <span className={i === 0 ? "sxp-add is-first" : "sxp-add"}>
                <span className="a">Add</span>
                <span className="b">
                  <Ic n="check" s={12} />
                </span>
                {i === 0 && <span className="sxp-cursor" />}
              </span>
            </div>
          ))}
        </div>
        <div className="sxp-band sxp-in" style={k(9)}>
          <b>Visit us</b>
          <span>Open 7 am to 8 pm, every day</span>
        </div>
      </div>
      <div className="sxp-toast sxp-light-toast">
        <Ic n="check" />
        <span>
          <b>Order 1042 placed</b>
          <small>Collect after 4 pm</small>
        </span>
      </div>
    </div>
  );
}
function WebBack() {
  const rows = [
    ["1042", "Mina", "Almond croissant x2", "Paid", "new"],
    ["1041", "Rafi", "Sourdough", "Paid", "ok"],
    ["1040", "Tania", "Country loaf, 2 coffees", "Ready", "soft"],
    ["1039", "Arif", "Birthday cake", "Baking", "warn"],
  ] as const;
  return (
    <div className="sxp sxp-dark sxp-grid-back">
      <div className="sxp-panel sxp-orders">
        <div className="sxp-head sxp-in" style={k(0)}>
          <b>Orders today</b>
          <Chip tone="soft">Live</Chip>
        </div>
        {rows.map(([id, who, what, st, tone], i) => (
          <div className={`sxp-tr sxp-in ${i === 0 ? "is-fresh" : ""}`} style={k(i === 0 ? 8 : i + 1)} key={id}>
            <span className="sxp-mono">#{id}</span>
            <span>
              <b>{who}</b>
              <small>{what}</small>
            </span>
            <Chip tone={tone}>{st}</Chip>
          </div>
        ))}
      </div>
      <div className="sxp-panel sxp-health">
        <div className="sxp-head sxp-in" style={k(1)}>
          <b>Site health</b>
        </div>
        {[
          ["lock", "SSL certificate", "Renews by itself"],
          ["cloud", "Backup", "Finished at 3 am"],
          ["bolt", "Speed", "Images resized for phones"],
          ["clock", "Uptime", "Checked every minute"],
        ].map(([ic, a, b], i) => (
          <div className="sxp-check sxp-in" style={k(2 + i)} key={a}>
            <span className="sxp-ok">
              <Ic n={ic} s={14} />
            </span>
            <span>
              <b>{a}</b>
              <small>{b}</small>
            </span>
          </div>
        ))}
        <div className="sxp-meter sxp-in" style={k(5)}>
          <small>Visitors this week</small>
          <div className="sxp-spark">
            {[0.35, 0.5, 0.42, 0.66, 0.58, 0.8, 0.92].map((h, i) => (
              <i key={i} style={{ "--h": h, "--k": 6 + i * 0.4 } as CSSProperties} />
            ))}
          </div>
        </div>
      </div>
      <div className="sxp-panel sxp-log">
        <div className="sxp-head sxp-in" style={k(2)}>
          <b>Server</b>
          <small>api.example-bakery.com</small>
        </div>
        {[
          ["GET", "/menu", "200", "38 ms"],
          ["POST", "/api/cart", "200", "41 ms"],
          ["POST", "/api/orders", "201", "52 ms"],
          ["POST", "/api/payments", "200", "88 ms"],
          ["GET", "/orders/1042", "200", "29 ms"],
        ].map(([m, p, c, t], i) => (
          <div className="sxp-line sxp-in" style={k(4 + i * 1.2)} key={p}>
            <span className={`sxp-m is-${m.toLowerCase()}`}>{m}</span>
            <span className="sxp-path">{p}</span>
            <span className="sxp-code">{c}</span>
            <span className="sxp-t">{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- CRM ---------------- */
function CrmFront() {
  const cols: [string, [string, string][]][] = [
    ["New", [["Rahim Motors", "Wants 3 scooters serviced"], ["Demo Store", "Asked for a quote"]]],
    ["Talking", [["Sample Clinic", "Call booked, Monday"]]],
    ["Won", [["Example Bakery", "Website and CRM"]]],
  ];
  return (
    <div className="sxp sxp-light sxp-crm">
      <div className="sxp-head sxp-in" style={k(0)}>
        <b>Sales board</b>
        <small>This month</small>
      </div>
      <div className="sxp-board">
        {cols.map(([title, cards], c) => (
          <div className="sxp-col sxp-in" style={k(1 + c)} key={title}>
            <small>{title}</small>
            {cards.map(([n, l], i) => (
              <div className={`sxp-lead ${c === 0 && i === 0 ? "is-mover" : ""}`} key={n}>
                <b>{n}</b>
                <span>{l}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <aside className="sxp-drawer">
        <div className="sxp-person">
          <span className="sxp-avatar">RM</span>
          <span>
            <b>Rahim Motors</b>
            <small>Moved to Won</small>
          </span>
        </div>
        {[
          ["chat", "Asked on the website form", "Mon 10:12"],
          ["phone", "Call with Nadia", "Mon 15:40"],
          ["doc", "Quote sent", "Tue 11:05"],
          ["check", "Paid in full", "Today"],
        ].map(([ic, a, t], i) => (
          <div className="sxp-step" style={k(i)} key={a}>
            <span className="sxp-dot">
              <Ic n={ic} s={12} />
            </span>
            <span>
              <b>{a}</b>
              <small>{t}</small>
            </span>
          </div>
        ))}
      </aside>
    </div>
  );
}
function CrmBack() {
  return (
    <div className="sxp sxp-dark sxp-crm-back">
      <div className="sxp-head sxp-in" style={k(0)}>
        <b>Automation</b>
        <Chip tone="ok">On</Chip>
      </div>
      <div className="sxp-flow">
        {[
          ["chat", "A lead fills the website form"],
          ["person", "It goes to the next free sales person"],
          ["bell", "A WhatsApp reminder after one day"],
          ["check", "Marked won when the invoice is paid"],
        ].map(([ic, t], i) => (
          <div className="sxp-node sxp-in" style={k(1 + i * 1.4)} key={t}>
            <span className="sxp-ok">
              <Ic n={ic} s={14} />
            </span>
            <span>{t}</span>
          </div>
        ))}
        <span className="sxp-pulse" aria-hidden="true" />
      </div>
      <div className="sxp-panel sxp-follow">
        <div className="sxp-head sxp-in" style={k(6)}>
          <b>Follow-ups today</b>
        </div>
        {[
          ["Demo Store", "Send the quote", "11:00"],
          ["Sample Clinic", "Call back", "15:30"],
          ["Rahim Motors", "Thank you message", "17:00"],
        ].map(([n, a, t], i) => (
          <div className="sxp-tr sxp-in" style={k(7 + i)} key={n}>
            <span className="sxp-mono">{t}</span>
            <span>
              <b>{n}</b>
              <small>{a}</small>
            </span>
            <Chip tone="soft">Nadia</Chip>
          </div>
        ))}
        <div className="sxp-meter sxp-in" style={k(10)}>
          <small>New leads, by week</small>
          <div className="sxp-spark">
            {[0.35, 0.5, 0.45, 0.7, 0.88].map((h, i) => (
              <i key={i} style={{ "--h": h, "--k": 11 + i * 0.4 } as CSSProperties} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Company apps ---------------- */
function AppsFront() {
  return (
    <div className="sxp sxp-light sxp-apps">
      <div className="sxp-phone sxp-in" style={k(0)}>
        <div className="sxp-phone-top">
          <small>Good morning,</small>
          <b>Karim</b>
        </div>
        <div className="sxp-shift">
          <span>
            <small>Your shift</small>
            <b>7 am to 3 pm</b>
          </span>
          <span className="sxp-ring" />
        </div>
        <small className="sxp-cap">Today&apos;s tasks</small>
        {["Open the till", "Fill the coffee beans", "Check the fridge", "Wipe the tables"].map((t, i) => (
          <div className="sxp-task" style={k(i)} key={t}>
            <span className="sxp-box">
              <Ic n="check" s={12} />
            </span>
            <span>{t}</span>
          </div>
        ))}
        <div className="sxp-clock sxp-in" style={k(4)}>
          Clock out at 3 pm
        </div>
      </div>
      <div className="sxp-side">
      <div className="sxp-manager">
        <div className="sxp-head sxp-in" style={k(1)}>
          <b>Manager view</b>
          <small>Main shop</small>
        </div>
        {[
          ["Karim", "On shift", "ok"],
          ["Sadia", "Starts at 11", "soft"],
          ["Jamal", "Day off", "soft"],
        ].map(([n, s, t], i) => (
          <div className="sxp-tr sxp-in" style={k(2 + i)} key={n}>
            <span className="sxp-avatar">{n[0]}</span>
            <b>{n}</b>
            <Chip tone={t as "ok" | "soft"}>{s}</Chip>
          </div>
        ))}
        <div className="sxp-meter sxp-in" style={k(5)}>
          <small>Tasks done today</small>
          <div className="sxp-bar">
            <i style={{ "--w": 0.75 } as CSSProperties} />
          </div>
        </div>
      </div>
      <div className="sxp-manager sxp-request sxp-in" style={k(6)}>
        <div className="sxp-head">
          <b>Requests</b>
          <Chip tone="new">1 new</Chip>
        </div>
        <div className="sxp-tr">
          <span className="sxp-avatar">S</span>
          <span className="sxp-req-text">
            <b>Sadia</b>
            <small>Swap Friday for Saturday?</small>
          </span>
          <span className="sxp-approve">
            <span>Approve</span>
            <span>Approved</span>
          </span>
        </div>
      </div>
      </div>
    </div>
  );
}
function AppsBack() {
  const stock = [
    ["Coffee beans", 0.22, "warn"],
    ["Milk", 0.64, "ok"],
    ["Paper cups", 0.48, "ok"],
    ["Croissants", 0.81, "ok"],
    ["Oat milk", 0.37, "ok"],
    ["Sugar", 0.9, "ok"],
  ] as const;
  return (
    <div className="sxp sxp-dark sxp-apps-back">
      <div className="sxp-panel">
        <div className="sxp-head sxp-in" style={k(0)}>
          <b>Stock</b>
          <small>Updated from the till</small>
        </div>
        {stock.map(([n, w, t], i) => (
          <div className="sxp-stock sxp-in" style={k(1 + i)} key={n}>
            <span>{n}</span>
            <div className={`sxp-bar is-${t}`}>
              <i style={{ "--w": w } as CSSProperties} />
            </div>
          </div>
        ))}
        <div className="sxp-meter sxp-in" style={k(8)}>
          <small>Cups sold, by hour</small>
          <div className="sxp-spark">
            {[0.4, 0.85, 0.7, 0.5, 0.62, 0.9, 0.55, 0.3].map((h, i) => (
              <i key={i} style={{ "--h": h, "--k": 9 + i * 0.35 } as CSSProperties} />
            ))}
          </div>
        </div>
      </div>
      <div className="sxp-panel">
        <div className="sxp-head sxp-in" style={k(3)}>
          <b>What happened</b>
        </div>
        {[
          ["box", "Coffee beans fell below 25%"],
          ["send", "Reorder sent to the supplier"],
          ["phone", "3 devices in sync"],
          ["cloud", "Saved to the cloud"],
          ["person", "Karim clocked in at 6:58 am"],
          ["doc", "Morning report sent to the owner"],
        ].map(([ic, t], i) => (
          <div className="sxp-check sxp-in" style={k(5 + i * 1.3)} key={t}>
            <span className="sxp-ok">
              <Ic n={ic} s={14} />
            </span>
            <span>
              <b>{t}</b>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- AI chat bots ---------------- */
function AiFront() {
  return (
    <div className="sxp sxp-light sxp-ai">
      <div className="sxp-ai-site" aria-hidden="true">
        <img src="/spin/bread.jpg" alt="" />
        <b>Fresh bread, every morning.</b>
        <span />
        <span />
      </div>
      <div className="sxp-chat">
        <div className="sxp-chat-head">
          <span className="sxp-avatar is-bolt">
            <Ic n="chat" s={14} />
          </span>
          <span>
            <b>Example Bakery</b>
            <small>Answers any time</small>
          </span>
        </div>
        <div className="sxp-msgs">
          <div className="sxp-msg is-you" style={k(0)}>Do you deliver to Dhanmondi?</div>
          <div className="sxp-msg is-bot" style={k(1)}>Yes, every day from 10 am to 7 pm. Delivery is Tk 60.</div>
          <div className="sxp-msg is-you" style={k(2)}>Can I order a cake for Friday?</div>
          <div className="sxp-msg is-bot is-typed" style={k(3)}>
            <span className="sxp-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="sxp-txt">Of course. What size, and what name on top?</span>
          </div>
          <div className="sxp-msg is-card" style={k(4)}>
            <Ic n="check" s={14} />
            Cake order sent to the team
          </div>
        </div>
        <div className="sxp-chat-input">
          Type a message
          <span>
            <Ic n="send" s={14} />
          </span>
        </div>
      </div>
    </div>
  );
}
function AiBack() {
  return (
    <div className="sxp sxp-dark sxp-grid-back is-two">
      <div className="sxp-panel">
        <div className="sxp-head sxp-in" style={k(0)}>
          <b>What it knows</b>
          <small>Your own facts</small>
        </div>
        {[
          ["Menu and prices", 1],
          ["Opening hours", 1],
          ["Delivery areas", 1],
          ["Cake orders, how they work", 0.7],
        ].map(([n, w], i) => (
          <div className="sxp-stock sxp-in" style={k(1 + i)} key={n as string}>
            <span>
              <Ic n="doc" s={14} /> {n}
            </span>
            <div className="sxp-bar is-ok">
              <i style={{ "--w": w } as CSSProperties} />
            </div>
          </div>
        ))}
        <div className="sxp-meter sxp-in" style={k(6)}>
          <small>Chats by day, this week</small>
          <div className="sxp-spark">
            {[0.3, 0.45, 0.4, 0.62, 0.7, 0.95, 0.8].map((h, i) => (
              <i key={i} style={{ "--h": h, "--k": 7 + i * 0.4 } as CSSProperties} />
            ))}
          </div>
        </div>
        <div className="sxp-check sxp-in" style={k(8)}>
          <span className="sxp-ok">
            <Ic n="chat" s={14} />
          </span>
          <span>
            <b>Answers in English and Bangla</b>
            <small>The same facts, in the language the customer writes</small>
          </span>
        </div>
      </div>
      <div className="sxp-panel">
        <div className="sxp-head sxp-in" style={k(2)}>
          <b>Handed to a person</b>
          <Chip tone="warn">1 waiting</Chip>
        </div>
        <div className="sxp-ticket sxp-in" style={k(4)}>
          <b>Wedding cake for 80 people</b>
          <small>The assistant asked for a call back. Assigned to Mina.</small>
        </div>
        <div className="sxp-head sxp-in" style={k(5)}>
          <b>Last questions</b>
        </div>
        {["Delivery to Dhanmondi", "Cake for Friday", "Gluten free bread"].map((q, i) => (
          <div className="sxp-check sxp-in" style={k(6 + i)} key={q}>
            <span className="sxp-ok">
              <Ic n="check" s={14} />
            </span>
            <span>
              <b>{q}</b>
              <small>Answered</small>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Social marketing ---------------- */
function SocialFront() {
  return (
    <div className="sxp sxp-light sxp-social">
      <div className="sxp-profile sxp-in" style={k(0)}>
        <span className="sxp-avatar is-ring">EB</span>
        <span>
          <b>example.boutique</b>
          <small>Hand-made clothes and gifts</small>
        </span>
        <span className="sxp-btn">Follow</span>
      </div>
      <div className="sxp-post sxp-in" style={k(1)}>
        <img src="/spin/hangers.jpg" alt="" />
        <span className="sxp-heart">
          <Ic n="heart" s={56} />
        </span>
        <div className="sxp-post-bar">
          <span className="sxp-like">
            <Ic n="heart" s={18} />
          </span>
          <Ic n="chat" s={18} />
          <Ic n="send" s={18} />
        </div>
        <small>New in: hand-embroidered hangers</small>
      </div>
      <div className="sxp-tiles">
        {["silk", "hangers", "silk"].map((im, i) => (
          <div className="sxp-tile sxp-in" style={k(3 + i)} key={i}>
            <img src={`/spin/${im}.jpg`} alt="" />
            {i === 0 && (
              <span className="sxp-play">
                <Ic n="play" s={14} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
function SocialBack() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const posts: Record<number, [string, string]> = {
    0: ["Post", "New in"],
    2: ["Reel", "Silk wall"],
    4: ["Ad", "Weekend sale"],
    5: ["Story", "Behind the scenes"],
  };
  return (
    <div className="sxp sxp-dark sxp-social-back">
      <div className="sxp-head sxp-in" style={k(0)}>
        <b>This week</b>
        <small>Planned with you, posted for you</small>
      </div>
      <div className="sxp-week">
        {days.map((d, i) => (
          <div className="sxp-day sxp-in" style={k(1 + i * 0.5)} key={d}>
            <small>{d}</small>
            {posts[i] && (
              <span className={`sxp-slot is-${posts[i][0].toLowerCase()}`} style={k(5 + i * 0.6)}>
                <b>{posts[i][0]}</b>
                {posts[i][1]}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="sxp-panel sxp-ad">
        <div className="sxp-head sxp-in" style={k(7)}>
          <b>Weekend sale ad</b>
          <Chip tone="ok">Running</Chip>
        </div>
        <div className="sxp-meter sxp-in" style={k(8)}>
          <small>Budget used</small>
          <div className="sxp-bar is-ok">
            <i style={{ "--w": 0.45 } as CSSProperties} />
          </div>
        </div>
        <div className="sxp-meter sxp-in" style={k(9)}>
          <small>People reached, by day</small>
          <div className="sxp-spark">
            {[0.2, 0.34, 0.5, 0.62, 0.78, 0.9].map((h, i) => (
              <i key={i} style={{ "--h": h, "--k": 9 + i * 0.4 } as CSSProperties} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const SCREENS: Record<string, Record<View, () => ReactNode>> = {
  web: { front: WebFront, back: WebBack },
  crm: { front: CrmFront, back: CrmBack },
  apps: { front: AppsFront, back: AppsBack },
  ai: { front: AiFront, back: AiBack },
  social: { front: SocialFront, back: SocialBack },
};

export default function ServicePreview({ id, view }: { id: string; view: View }) {
  const Screen = SCREENS[id]?.[view];
  return Screen ? <Screen /> : null;
}
