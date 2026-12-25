import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SkipLink from "@/components/SkipLink";
import { emblemCss } from "@/lib/brand";
import { EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy policy | Scrap-Buzz",
  description: "What Scrap-Buzz collects when you visit the site or get in touch, why, and how to ask us to change or delete it.",
};

const UPDATED = "22 December 2026";

export default function Privacy() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <section className="band page-head legal-head" aria-labelledby="page-title">
          <div className="container">
            <h1 id="page-title">Privacy policy</h1>
            <p>What we collect when you visit this site or get in touch, why we keep it, and how to have it changed or deleted.</p>
            <p className="legal-date">Last updated {UPDATED}</p>
          </div>
        </section>
        <section className="band legal-band">
          <div className="container">
            <article className="legal">
              <h2>Who we are</h2>
              <p>
                Scrap-Buzz builds websites, CRM systems, company apps, AI chat bots and social marketing for new businesses. In this policy
                &ldquo;we&rdquo; means Scrap-Buzz. For any question about your information, write to{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>

              <h2>What we collect</h2>
              <ul>
                <li>
                  <b>When you get in touch.</b> Your name, email address, what you need and anything you choose to tell us about your
                  business, whether by email or through the form on our contact page.
                </li>
                <li>
                  <b>When you become a client.</b> The details we need to plan, build and bill your project: your business details, the
                  content and files you send us, and payment records.
                </li>
                <li>
                  <b>When you visit the site.</b> Our hosting provider records basic technical data, such as your IP address, browser
                  type and the pages requested, to keep the site running and secure.
                </li>
              </ul>

              <h2>What we do not collect</h2>
              <p>
                This site does not use advertising or tracking cookies, and it does not run analytics. Its fonts and images are served
                from our own site, so visiting a page does not send your details to other companies.
              </p>

              <h2>How we use it</h2>
              <ul>
                <li>To reply to you and plan the work with you.</li>
                <li>To build, run and support what we make for you.</li>
                <li>To send quotes and invoices, and to keep the records the law asks us to keep.</li>
              </ul>
              <p>We do not sell your information, and we do not use it for advertising.</p>

              <h2>Who we share it with</h2>
              <p>
                Only the services we need to do the work, such as our hosting and email providers, and only as far as they need it. We
                share information with others only when the law requires it.
              </p>

              <h2>Data in the systems we build for you</h2>
              <p>
                When we build a website, CRM, app or chat bot that holds information about your own customers, that information belongs
                to you. We work with it only on your instructions, and only to build, run and support that system. The details are set
                out in your project agreement.
              </p>

              <h2>How long we keep it</h2>
              <p>
                We keep enquiries for as long as we need them to reply and follow up. We keep client records for as long as the work
                and the law require, then delete them.
              </p>

              <h2>Your choices</h2>
              <p>
                You can ask to see the information we hold about you, to correct it, or to delete it. Write to{" "}
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and we will reply.
              </p>

              <h2>Changes to this policy</h2>
              <p>If we change how we handle information, we will update this page and the date at the top.</p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
