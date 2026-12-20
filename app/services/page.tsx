import type { Metadata } from "next";
import { ModuleBoard, ServiceCards, SocialPlan, WebsiteBuild } from "@/components/home/Sections";
import { HubSection, PickService } from "@/components/home/Shared";
import Reveal from "@/components/Reveal";
import ScrollFx from "@/components/ScrollFx";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SkipLink from "@/components/SkipLink";
import { emblemCss } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Services | Scrap-Buzz",
  description: "Websites, CRM systems, company apps, AI chat bots and social marketing for new businesses, from one team.",
};

export default function Services() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <Reveal />
      <ScrollFx />
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <section className="band page-head" aria-labelledby="page-title">
          <div className="container">
            <h1 id="page-title">Services</h1>
            <p>Websites, CRM systems, company apps, AI chat bots and social marketing, built by one team.</p>
            <a className="button primary" href="/contact">
              Start a project
            </a>
          </div>
        </section>
        <PickService />
        <ServiceCards />
        <ModuleBoard />
        <WebsiteBuild />
        <SocialPlan />
        <HubSection />
      </main>
      <SiteFooter />
    </>
  );
}
