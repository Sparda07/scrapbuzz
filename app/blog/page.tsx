import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { emblemCss } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Blog | Scrap-Buzz",
  description: "Notes from Scrap-Buzz on starting and running a new business online.",
};

// A placeholder until the CMS is chosen and the first posts are written.
export default function Blog() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="band blog-empty" aria-labelledby="blog-title">
          <div className="container">
            <h1 id="blog-title">Blog</h1>
            <p>The first posts are on the way: what a new business needs online, and how we build it.</p>
            <a className="button secondary" href="/contact">
              Ask us something instead
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
