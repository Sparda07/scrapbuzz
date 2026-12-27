import type React from "react";
// Sections used on more than one page: the hub, "Pick a service" and our own products.
import ServiceHub, { type HubBranch } from "@/components/ServiceHub";
import ServiceSpin, { type SpinService } from "@/components/ServiceSpin";
import { BLOCKS, HUB, icon, mark, toolIcon } from "@/lib/brand";

const TABS: SpinService[] = [
  { id: "web", word: "website", label: "Websites", line: "From a one-page site to a full online store, built to work on every phone.", icon: icon("web") },
  { id: "crm", word: "CRM", label: "CRM systems", line: "Every lead, customer and sale in one place, so nothing slips.", icon: icon("systems") },
  { id: "apps", word: "team app", label: "Company apps", line: "Apps your team uses every day, built around how you already work.", icon: icon("software") },
  { id: "ai", word: "AI assistant", label: "AI chat bots", line: "A chat bot on your site that answers from your own facts, day and night.", icon: icon("ai") },
  { id: "social", word: "social feed", label: "Social marketing", line: "Facebook and Instagram pages, content and ads, planned week by week.", icon: icon("instagram") },
];

/* The hub: light running out of the S to each part of a business */
export function HubSection() {
  const branches: HubBranch[] = HUB.map((h) => ({
    term: BLOCKS.find((b) => b.id === h.id)!.name,
    termIcon: icon(h.id),
    tool: h.tool,
    toolIcon: toolIcon(h.toolId),
  }));
  return (
    <section className="band services" id="hub" aria-labelledby="hub-title">
      <div className="container">
        <div className="head head-center rv">
          <h2 id="hub-title">Everything a new business needs, in one place</h2>
        </div>
        <ServiceHub branches={branches} mark={mark("var(--color-ink)", "var(--color-bolt)", 'aria-hidden="true"')} />
      </div>
    </section>
  );
}

/* What we build, each with a working sample */
export function PickService() {
  return (
    <section className="band" id="build" aria-labelledby="build-title">
      <div className="container">
        <div className="head rv">
          <h2 id="build-title">Pick a service. Watch it come together.</h2>
          <p>Five things a new business needs, each one built around your shop.</p>
        </div>
        <div className="rv">
          <ServiceSpin services={TABS} />
        </div>
      </div>
    </section>
  );
}

/* Our own products. On /products it is the page's heading, so it becomes the h1. */
export function ProductsSection({ page = false }: { page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <section className={page ? "band products products-page" : "band products"} id="products" aria-labelledby="products-title">
      <div className="container">
        <div className="head rv">
          <Heading id="products-title">Our own products</Heading>
          <p>Software we build and run ourselves, next to the work we do for clients.</p>
        </div>
        <div className="product-list">
          <article className="product product-live rv" style={{ "--d": "0ms" } as React.CSSProperties}>
            <div className="product-shot" aria-hidden="true">
              <img src="/products/gifly.jpg" alt="" width={1920} height={1200} loading="lazy" />
            </div>
            <div className="product-body">
              <div className="product-top">
                <h3>Gifly</h3>
                <span className="product-status">Live</span>
              </div>
              <p>Free video downloader and HD GIF maker for Facebook, Instagram and X.</p>
              <a className="product-link" href="https://gifly.scrap-buzz.com/" target="_blank" rel="noopener">
                Visit Gifly
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            </div>
          </article>
          <article className="product product-soon rv" style={{ "--d": "120ms" } as React.CSSProperties}>
            <div className="product-mark" aria-hidden="true">
              <span className="product-ring" />
              <span className="product-ring" style={{ "--r": "1.2s" } as React.CSSProperties} />
              <span className="product-bolt" dangerouslySetInnerHTML={{ __html: icon("bolt", "var(--color-bolt)") }} />
            </div>
            <div className="product-body">
              <div className="product-top">
                <h3>Pharchem</h3>
                <span className="product-status is-soon">Coming soon</span>
              </div>
              <p>Our next product. More about it here soon.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
