import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SkipLink from "@/components/SkipLink";
import { emblemCss } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Blog | Scrap-Buzz",
  description: "Notes from Scrap-Buzz on starting and running a new business online. Coming soon.",
};

const WORDS = ["websites", "CRM systems", "company apps", "AI chat bots", "social marketing"];
const k = (n: number) => ({ "--k": n }) as CSSProperties;

// A placeholder until the CMS is chosen and the first posts are written.
export default function Blog() {
  const title = "Coming soon";
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <section className="band blog-soon" aria-labelledby="blog-title">
          <div className="container blog-grid">
            <div className="blog-copy">
              <h1 id="blog-title" className="blog-title" aria-label={`Blog: ${title}`}>
                {title.split("").map((c, i) => (
                  <span aria-hidden="true" style={k(i)} key={i}>
                    {c === " " ? "\u00a0" : c}
                  </span>
                ))}
              </h1>
              <p className="blog-line">
                Notes for new businesses on{" "}
                <span className="blog-words" aria-hidden="true">
                  {WORDS.map((w, i) => (
                    <span style={k(i)} key={w}>
                      {w}
                    </span>
                  ))}
                </span>
                <span className="sr-only">websites, CRM systems, company apps, AI chat bots and social marketing</span>
              </p>
              <a className="button secondary" href="/contact">
                Ask us something instead
              </a>
            </div>
            {/* three posts writing themselves, line by line */}
            <div className="blog-stack" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <div className={`blog-card blog-card-${i}`} style={k(i)} key={i}>
                  <span className="bc-img" />
                  <span className="bc-tag" />
                  <span className="bc-line w1" />
                  <span className="bc-line w2" />
                  <span className="bc-line w3" />
                  <span className="bc-caret" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
