import { lockup, mark } from "@/lib/brand";

// The four places a visitor can go. They sit in one floating glass pill.
const LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#products", label: "Products" },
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

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="/" aria-label="Scrap-Buzz, home" dangerouslySetInnerHTML={{ __html: lockup('aria-hidden="true"') }} />
          <p>Websites, CRM, apps, AI chat bots and social marketing for new businesses.</p>
        </div>
        <nav aria-label="Footer">
          <ul>
            {[...LINKS, CONTACT].map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="footer-copy">© 2026 Scrap-Buzz</p>
      </div>
    </footer>
  );
}
