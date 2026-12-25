import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SkipLink from "@/components/SkipLink";
import Tilt from "@/components/Tilt";
import { emblemCss, icon, mark } from "@/lib/brand";
import { EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Products | Scrap-Buzz",
  description: "Software Scrap-Buzz builds and runs itself: Gifly, a free video downloader and GIF maker, and Pharchem, coming soon.",
};

const GIFLY = "https://g-ifly.vercel.app/";

// What Gifly does, as its own site says it.
const GIFLY_FEATURES: [string, string, string][] = [
  ["download", "HD video downloads", "Paste a link from Facebook, Instagram or X and save the video as an HD MP4."],
  ["gif", "A GIF maker", "Turn any clip into a GIF, right in the browser."],
  ["device", "Phone, tablet or PC", "Works in the browser on any screen, with nothing to install."],
  ["shield", "Free, no sign-up", "No account and no watermark on what you save."],
];

const FEATURE_ICON: Record<string, string> = {
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  gif: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 12H8.5a1.5 1.5 0 0 0 0 3H10v-1.5M13 9.5v5M16 15V9.5h2.5M16 12h2"/>',
  device: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
};
const svg = (paths: string) =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const k = (n: number) => ({ "--k": n }) as CSSProperties;

// Sparks spread over the dark sections: fixed positions and timings, worked out once, so every visit looks the same.
const SPARKS: CSSProperties[] = Array.from({ length: 34 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    "--x": `${(r(1) * 100).toFixed(1)}%`,
    "--y": `${(8 + r(2) * 88).toFixed(1)}%`,
    "--s": `${(2.5 + r(3) * 3).toFixed(1)}px`,
    "--t": `${(9 + r(4) * 9).toFixed(1)}s`,
    "--d": `${(-r(5) * 18).toFixed(1)}s`,
    "--c": r(6) > 0.7 ? "var(--ember-400)" : "var(--glacier)",
  } as CSSProperties;
});

export default function Products() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <SkipLink />
      <SiteHeader />
      <main id="main">
        {/* the three dark sections share one moving background: a faint grid, a light passing down it,
            slow glows, rising sparks and the odd streak of light */}
        <div className="pbg">
          <div className="pbg-bg" aria-hidden="true">
            <span className="pbg-grid" />
            <span className="pbg-scan" />
            <span className="pbg-orb pbg-orb-0" />
            <span className="pbg-orb pbg-orb-1" />
            <span className="pbg-orb pbg-orb-2" />
            {SPARKS.map((d, i) => (
              <span className="pbg-dot" style={d} key={i} />
            ))}
            {[0, 1, 2].map((i) => (
              <span className={`pbg-streak pbg-streak-${i}`} key={i} />
            ))}
          </div>
        {/* hero: the headline beside a small stage, Gifly in front, Pharchem waiting behind it */}
        <section className="band ph" aria-labelledby="page-title">
          <div className="container ph-grid">
            <div className="ph-copy">
              <h1 id="page-title">Products we build and run</h1>
              <p>Alongside client work, we make our own software. One is live for anyone to use; the next is on the way.</p>
              <div className="actions">
                <a className="button primary" href={GIFLY} target="_blank" rel="noopener">
                  Try Gifly
                </a>
                <a className="button secondary" href="/contact">
                  Build a product with us
                </a>
              </div>
            </div>
            <div className="ph-stage" aria-hidden="true">
              <span className="ph-glow" />
              <div className="ph-back">
                <span className="ph-back-mark" dangerouslySetInnerHTML={{ __html: mark("var(--glacier)", "var(--color-bolt)") }} />
                <span className="ph-back-text">
                  <b>Pharchem</b>
                  <small>Coming soon</small>
                </span>
                <span className="ph-scan" />
              </div>
              <Tilt className="ph-front" max={8}>
                <img src="/products/gifly.jpg" alt="" width={1920} height={1200} />
              </Tilt>
              {["HD MP4", "No sign-up", "No watermark", "GIF maker"].map((t, i) => (
                <span className={`ph-chip ph-chip-${i}`} style={k(i)} key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Gifly */}
        <section className="band pd" id="gifly" aria-labelledby="gifly-title">
          <div className="container pd-grid">
            <Tilt className="pd-shot rv" max={5}>
              <img src="/products/gifly.jpg" alt="The Gifly home page: paste a video link, then download it or make a GIF" width={1920} height={1200} loading="lazy" />
            </Tilt>
            <div className="pd-copy rv">
              <div className="product-top">
                <h2 id="gifly-title">Gifly</h2>
                <span className="product-status">Live</span>
              </div>
              <p className="pd-lead">Save videos from Facebook, Instagram and X, and turn them into GIFs, free.</p>
              <ul className="pd-feats">
                {GIFLY_FEATURES.map(([ic, title, line], i) => (
                  <li key={title} style={k(i)}>
                    <span className="pd-ic" dangerouslySetInnerHTML={{ __html: svg(FEATURE_ICON[ic]) }} />
                    <span>
                      <b>{title}</b>
                      <small>{line}</small>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="actions">
                <a className="button primary" href={GIFLY} target="_blank" rel="noopener">
                  Visit Gifly
                </a>
                <span className="pd-note">YouTube support is coming soon.</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pharchem */}
        <section className="band pd pd-soon" id="pharchem" aria-labelledby="pharchem-title">
          <div className="container pd-grid is-flip">
            <div className="pd-copy rv">
              <div className="product-top">
                <h2 id="pharchem-title">Pharchem</h2>
                <span className="product-status is-soon">Coming soon</span>
              </div>
              <p className="pd-lead">Our next product is being built now. We will share what it does here when it is ready.</p>
              <div className="actions">
                <a className="button secondary" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Tell me when Pharchem launches")}`}>
                  Tell me when it launches
                </a>
              </div>
            </div>
            {/* a blueprint that keeps assembling itself: the product, still being built */}
            <div className="pd-build rv" aria-hidden="true">
              <div className="pb-grid">
                {Array.from({ length: 6 }, (_, i) => (
                  <span className={`pb-block pb-${i}`} style={k(i)} key={i} />
                ))}
                <span className="pb-bolt" dangerouslySetInnerHTML={{ __html: icon("bolt", "var(--color-bolt)") }} />
              </div>
              <div className="pb-bar">
                <span>In the works</span>
                <i />
              </div>
            </div>
          </div>
        </section>
        </div>

        {/* invite */}
        <section className="band light pc" aria-labelledby="pc-title">
          <div className="container pc-grid rv">
            <h2 id="pc-title">Have an idea for a product?</h2>
            <p>We build software products for clients too, from the first sketch to launch day.</p>
            <a className="button primary" href="/contact">
              Talk to us
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
      <Reveal />
    </>
  );
}
