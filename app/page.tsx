import { ClientStory, ModuleBoard, ServiceCards, SocialPlan, Statement, WebsiteBuild } from "@/components/home/Sections";
import HeroShards from "@/components/HeroShards";
import Reveal from "@/components/Reveal";
import ScrollFx from "@/components/ScrollFx";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SkipLink from "@/components/SkipLink";
import { HubSection, PickService, ProductsSection } from "@/components/home/Shared";
import { emblemCss } from "@/lib/brand";

export default function Home() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <Reveal />
      <ScrollFx />
      <SkipLink />

      <SiteHeader />

      <main id="main">
        {/* 0. Hero: the glass shards behind the headline, words at the bottom left */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <HeroShards />
          <div className="container hero-grid">
            <h1 id="hero-title" className="hero-title">
              Start a business.
              <br />
              We build the rest.
            </h1>
            <p className="hero-line">Websites, CRM, apps, AI chat bots and social marketing, from one team.</p>
            <div className="actions">
              <a className="button primary" href="/contact">
                Start a project
              </a>
              <a className="button secondary" href="/services">
                See our services
              </a>
            </div>
          </div>
        </section>

        {/* 1. Services: three cards, each a small working picture of the job */}
        <ServiceCards />

        {/* 2. Every module a business runs on, on a board that flattens as you scroll */}
        <ModuleBoard />

        {/* 3. One statement, lit word by word */}
        <Statement />

        {/* 4. How we build a website */}
        <WebsiteBuild />

        {/* 5. Social marketing as one month of work */}
        <SocialPlan />

        {/* 6. A client site that is live today */}
        <ClientStory />

        {/* 7. The hub: light running out of the S to each part of a business */}
        <HubSection />

        {/* 8. What we build, each with a working sample */}
        <PickService />

        {/* 9. Why one team */}
        <section className="band light" id="one-team" aria-labelledby="team-title">
          <div className="container team-grid">
            <h2 id="team-title" className="rv">One team, so the parts fit</h2>
            <div className="team-copy rv">
              <p className="statement">
                The website sends leads to your CRM. The chat bot answers from the same facts. The posts send people to
                the same shop.
              </p>
              <p>
                When one team builds all of it, nothing has to be glued together later, and you have one number to call
                when something needs to change.
              </p>
            </div>
          </div>
        </section>

        {/* 11. Our own products */}
        <ProductsSection />

      </main>

      <SiteFooter />
    </>
  );
}
