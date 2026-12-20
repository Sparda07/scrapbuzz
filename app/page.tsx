import { ClientStory, ModuleBoard, ServiceCards, SocialPlan, Statement, WebsiteBuild } from "@/components/home/Sections";
import HeroShards from "@/components/HeroShards";
import Reveal from "@/components/Reveal";
import ScrollFx from "@/components/ScrollFx";
import ServiceHub, { type HubBranch } from "@/components/ServiceHub";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import ServiceSpin, { type SpinService } from "@/components/ServiceSpin";
import { BLOCKS, HUB, emblemCss, icon, mark, toolIcon } from "@/lib/brand";

const TABS: SpinService[] = [
  { id: "web", word: "website", label: "Websites", line: "From a one-page site to a full online store, built to work on every phone.", icon: icon("web") },
  { id: "crm", word: "CRM", label: "CRM systems", line: "Every lead, customer and sale in one place, so nothing slips.", icon: icon("systems") },
  { id: "apps", word: "team app", label: "Company apps", line: "Apps your team uses every day, built around how you already work.", icon: icon("software") },
  { id: "ai", word: "AI assistant", label: "AI chat bots", line: "A chat bot on your site that answers from your own facts, day and night.", icon: icon("ai") },
  { id: "social", word: "social feed", label: "Social marketing", line: "Facebook and Instagram pages, content and ads, planned week by week.", icon: icon("instagram") },
];

export default function Home() {
  const branches: HubBranch[] = HUB.map((h) => ({
    term: BLOCKS.find((b) => b.id === h.id)!.name,
    termIcon: icon(h.id),
    tool: h.tool,
    toolIcon: toolIcon(h.toolId),
  }));

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <Reveal />
      <ScrollFx />
      <a className="skip" href="#main">
        Skip to content
      </a>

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
              <a className="button secondary" href="#services">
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
        <section className="band services" id="hub" aria-labelledby="hub-title">
          <div className="container">
            <div className="head head-center rv">
              <h2 id="hub-title">Everything a new business needs, in one place</h2>
            </div>
            <ServiceHub branches={branches} mark={mark("var(--color-ink)", "var(--color-bolt)", 'aria-hidden="true"')} />
          </div>
        </section>

        {/* 8. What we build, each with a working sample */}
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
        <section className="band products" id="products" aria-labelledby="products-title">
          <div className="container products-grid rv">
            <div
              className="products-bolt"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: icon("bolt", "var(--color-bolt)") }}
            />
            <div>
              <h2 id="products-title">Our own products are next</h2>
              <p>
                The bolt in the middle of our logo stands for software we build and run ourselves. The first products
                will be announced here.
              </p>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}
