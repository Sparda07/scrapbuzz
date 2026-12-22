import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ServiceExplorer, { type ExplorerService } from "@/components/ServiceExplorer";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SkipLink from "@/components/SkipLink";
import { emblemCss, icon } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Services | Scrap-Buzz",
  description: "Websites, CRM systems, company apps, AI chat bots and social marketing for new businesses, from one team.",
};

// The five services. Each opens a sample: what customers see, and what the owner runs it from.
const SERVICES: ExplorerService[] = [
  { id: "web", name: "Websites", line: "From a one-page site to a full online store, built for every phone.", icon: icon("web"), front: "The website", back: "Behind it" },
  { id: "crm", name: "CRM systems", line: "Every lead, customer and sale in one place, so nothing slips.", icon: icon("systems"), front: "The sales board", back: "Automation" },
  { id: "apps", name: "Company apps", line: "Apps your team uses every day, built around how you already work.", icon: icon("software"), front: "The staff app", back: "Stock and sync" },
  { id: "ai", name: "AI chat bots", line: "A chat bot that answers from your own facts, day and night.", icon: icon("ai"), front: "The chat", back: "What it knows" },
  { id: "social", name: "Social marketing", line: "Facebook and Instagram pages, content and ads, week by week.", icon: icon("instagram"), front: "The feed", back: "Plan and ads" },
];

export default function Services() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <Reveal />
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <section className="band page-head" aria-labelledby="page-title">
          <div className="container">
            <h1 id="page-title">Services</h1>
            <p>Pick one to see a sample of how we build it: the side your customers see, and the side you run.</p>
          </div>
        </section>
        <section className="band sg-band" aria-label="Our five services">
          <div className="container">
            <ServiceExplorer services={SERVICES} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
