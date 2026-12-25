import { ClientStory, ModuleBoard, ServiceCards, SocialPlan, Statement, WebsiteBuild } from "@/components/home/Sections";
import HeroShards from "@/components/HeroShards";
import Reveal from "@/components/Reveal";
import ScrollFx from "@/components/ScrollFx";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SkipLink from "@/components/SkipLink";
import { HubSection, PickService, ProductsSection } from "@/components/home/Shared";
import BusinessGoals, { type Goal } from "@/components/home/BusinessGoals";
import { emblemCss, icon } from "@/lib/brand";

// The owner's problems, in their words, and what each one turns into once we build for it.
const GOALS: Goal[] = [
  {
    id: "web",
    goal: "More customers should find us online",
    service: "Website",
    today: "People search for you, find an old Facebook page or nothing at all, and buy from someone else.",
    build: "A website made for phones, with your prices, photos and a way to order or book.",
    gains: ["Customers can order or book at any hour", "You look as trustworthy as the big names", "Every enquiry reaches your inbox or your CRM"],
    with: ["CRM", "AI chat bot", "Social"],
    href: "/services?s=web",
    icon: icon("web"),
  },
  {
    id: "crm",
    goal: "Enquiries keep slipping through",
    service: "CRM system",
    today: "Leads arrive on Facebook, WhatsApp, calls and the website, and some are simply forgotten.",
    build: "A CRM that gathers every enquiry in one list, with who is handling it and when to follow up.",
    gains: ["Every lead has an owner and a next step", "A reminder before a customer goes cold", "You see which channel brings the sales"],
    with: ["Website", "Company app"],
    href: "/services?s=crm",
    icon: icon("systems"),
  },
  {
    id: "apps",
    goal: "My team runs on paper and Excel",
    service: "Company app",
    today: "Attendance, stock and orders live in notebooks and spreadsheets, and the numbers never match.",
    build: "An app for your staff and managers: shifts, tasks, stock and reports in one place.",
    gains: ["You see the whole day without calling round", "A warning before stock runs out", "Reports are ready when you need them"],
    with: ["CRM", "Website"],
    href: "/services?s=apps",
    icon: icon("software"),
  },
  {
    id: "ai",
    goal: "Customers message when we are closed",
    service: "AI chat bot",
    today: "Questions arrive at night and on holidays, and by morning the customer has gone elsewhere.",
    build: "An AI chat bot that answers from your own prices and policies, in English and Bangla.",
    gains: ["Answers in seconds, day and night", "Hard questions handed to your staff", "Your team stops typing the same replies"],
    with: ["Website", "CRM"],
    href: "/services?s=ai",
    icon: icon("ai"),
  },
  {
    id: "social",
    goal: "Not enough people know our name",
    service: "Social marketing",
    today: "Posts go out when someone has time, and ad money is spent without knowing what worked.",
    build: "A planned month of posts, reels and ads on Facebook and Instagram that send people to your shop.",
    gains: ["A steady, planned presence every week", "Ads shown to the people who buy", "A report each month on what worked"],
    with: ["Website", "AI chat bot"],
    href: "/services?s=social",
    icon: icon("instagram"),
  },
];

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

        {/* 9. What we do for your business: the owner's problem, what we build, what changes */}
        <section className="band light" id="for-business" aria-labelledby="biz-title">
          <div className="container">
            <div className="biz-head rv">
              <h2 id="biz-title">What we do for your business</h2>
              <p>Pick what is holding the business back. Here is what we build for it, and what changes for you.</p>
            </div>
            <div className="rv">
              <BusinessGoals goals={GOALS} />
            </div>
            <ul className="biz-team rv" aria-label="Why one team">
              <li>
                <b>One plan for the whole business</b>
                <span>We map the website, system and marketing together before anything is built.</span>
              </li>
              <li>
                <b>One team to call</b>
                <span>When something needs to change, you talk to the people who built it.</span>
              </li>
              <li>
                <b>Every part connected</b>
                <span>The website sends leads to your CRM, and the chat bot answers from the same facts.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 11. Our own products */}
        <ProductsSection />

      </main>

      <SiteFooter />
    </>
  );
}
