import type { CSSProperties } from "react";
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

// Soft beams of light behind the heading: [left %, width px, strength, breath seconds, colour token].
// Mostly cool glacier light, two warm ember beams for the brand.
const RAYS: [number, number, number, number, string][] = [
  [4, 70, 0.07, 7.2, "glacier"],
  [12, 120, 0.1, 9.1, "frost"],
  [23, 46, 0.12, 6.4, "glacier"],
  [31, 90, 0.08, 8.3, "ember-400"],
  [42, 140, 0.09, 10.2, "frost"],
  [53, 56, 0.13, 6.9, "glacier"],
  [61, 100, 0.08, 8.8, "frost"],
  [70, 40, 0.12, 7.6, "glacier"],
  [77, 110, 0.07, 9.6, "ember-400"],
  [88, 64, 0.1, 6.6, "frost"],
  [95, 90, 0.07, 8.1, "glacier"],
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
          <div className="rays" aria-hidden="true">
            {RAYS.map(([x, w, o, t, c], i) => (
              <i key={i} style={{ "--x": `${x}%`, "--w": `${w}px`, "--o": o, "--t": `${t}s`, "--k": i, "--c": `var(--${c})` } as CSSProperties} />
            ))}
          </div>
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
