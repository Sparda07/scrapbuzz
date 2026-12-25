import type { Metadata } from "next";
import ContactPlanner, { type PlanService } from "@/components/ContactPlanner";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SkipLink from "@/components/SkipLink";
import { emblemCss, icon, mark } from "@/lib/brand";
import { EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact | Scrap-Buzz",
  description: "Tell Scrap-Buzz what your business needs. We plan the website, system and marketing with you, then send a written quote.",
};

const SERVICES: PlanService[] = [
  { id: "web", label: "Website", icon: icon("web") },
  { id: "crm", label: "CRM system", icon: icon("systems") },
  { id: "apps", label: "Company app", icon: icon("software") },
  { id: "ai", label: "AI chat bot", icon: icon("ai") },
  { id: "social", label: "Social marketing", icon: icon("instagram") },
];

export default function Contact() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <section className="band cpage" aria-labelledby="contact-title">
          <div className="container">
            <div className="cpage-head">
              <h1 id="contact-title">Tell us about your business</h1>
              <p>Three short parts. We read every message and come back with a plan and a written quote.</p>
            </div>
            <ContactPlanner services={SERVICES} mark={mark("var(--glacier)", "var(--color-bolt)")} email={EMAIL} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
