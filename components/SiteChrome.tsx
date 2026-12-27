import { lockup, mark } from "@/lib/brand";
import { CHANNELS, EMAIL, type Channel } from "@/lib/contact";

// The four places a visitor can go. They sit in one floating glass pill.
const LINKS = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/blog", label: "Blog" },
];
const CONTACT = { href: "/contact", label: "Contact" };

export function SiteHeader() {
  return (
    <header className="nav">
      <nav aria-label="Main" className="nav-pill">
        {/* the light that runs round the border; transform only, see .nav-glow in globals.css */}
        <span className="nav-glow" aria-hidden="true">
          <span />
        </span>
        <span className="nav-glow nav-glow-soft" aria-hidden="true">
          <span />
        </span>
        <a href="/" className="nav-mark" aria-label="Scrap-Buzz, home" dangerouslySetInnerHTML={{ __html: mark("var(--color-paper)", "var(--color-bolt)", 'aria-hidden="true"') }} />
        <ul className="nav-links">
          {[...LINKS, CONTACT].map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

// Footer columns. Service links open that service's sample on /services; a link with no href is not live yet.
type FootLink = { label: string; href?: string; external?: boolean; tag?: string };
const COLUMNS: { title: string; links: FootLink[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Websites", href: "/services?s=web" },
      { label: "CRM systems", href: "/services?s=crm" },
      { label: "Company apps", href: "/services?s=apps" },
      { label: "AI chat bots", href: "/services?s=ai" },
      { label: "Social marketing", href: "/services?s=social" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Gifly", href: "https://gifly.scrap-buzz.com/", external: true, tag: "Live" },
      { label: "Pharchem", tag: "Coming soon" },
      { label: "All products", href: "/products" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Start a project", href: "/contact" },
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms and conditions", href: "/terms" },
    ],
  },
];

// Small line icons for the channel tiles (24 grid, drawn with the current colour).
const CHANNEL_ICON: Record<Channel["id"], string> = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  whatsapp:
    '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M9.2 8.2c-.4 3 2.9 6.4 6 6.1l.9-1.5-1.9-1-1 .8a4.4 4.4 0 0 1-2.5-2.5l.8-1-1-1.9Z"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>',
  facebook: '<path d="M14.5 21v-7.2h2.6l.4-3.2h-3V8.7c0-.9.3-1.5 1.6-1.5h1.6V4.4a20 20 0 0 0-2.4-.1c-2.4 0-4 1.4-4 4.1v2.2H8.6v3.2h2.7V21"/>',
};
const svg = (paths: string, cls = "") =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cls ? ` class="${cls}"` : ""}>${paths}</svg>`;
const ARROW = svg('<path d="M7 17 17 7M9 7h8v8"/>', "foot-arrow");

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      {/* the S rises out of the dark above the grid, lit from below; decoration only */}
      <div className="foot-mark" aria-hidden="true">
        <span className="foot-glow" />
        <span className="foot-s" dangerouslySetInnerHTML={{ __html: mark("var(--glacier)", "var(--color-bolt)") }} />
      </div>
      <div className="container foot-body">
        <div className="foot-grid">
          <ul className="foot-channels" aria-label="Reach us">
            {CHANNELS.map((c) => {
              const inner = (
                <>
                  <span className="foot-ic" dangerouslySetInnerHTML={{ __html: svg(CHANNEL_ICON[c.id]) }} />
                  <span className="foot-ch-text">
                    <b>{c.label}</b>
                    <small>{c.note}</small>
                  </span>
                </>
              );
              return (
                <li key={c.id}>
                  {c.href ? (
                    <a className="foot-ch is-live" href={c.href}>
                      {inner}
                      <span dangerouslySetInnerHTML={{ __html: ARROW }} />
                    </a>
                  ) : (
                    <span className="foot-ch">{inner}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <nav className="foot-cols" aria-label="Footer">
            {COLUMNS.map((col) => (
              <div className="foot-col" key={col.title}>
                <h2 className="foot-h">{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.href ? (
                        <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener" } : {})}>
                          {l.label}
                        </a>
                      ) : (
                        <span className="foot-off">{l.label}</span>
                      )}
                      {l.tag && <span className={l.href ? "foot-tag is-live" : "foot-tag"}>{l.tag}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="foot-col">
              <h2 className="foot-h">Contact</h2>
              <a className="foot-mail" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <p>Clients in Bangladesh and abroad. We work in English.</p>
              <a className="button primary foot-cta" href="/contact">
                Start a project
              </a>
            </div>
          </nav>
        </div>
        <div className="foot-base">
          <a href="/" aria-label="Scrap-Buzz, home" dangerouslySetInnerHTML={{ __html: lockup('aria-hidden="true"') }} />
          <p>Websites, CRM, apps, AI chat bots and social marketing for new businesses.</p>
          <p className="foot-copy">© {year} Scrap-Buzz. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
