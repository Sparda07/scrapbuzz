import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import StartForm from "@/components/StartForm";
import Reveal from "@/components/Reveal";
import { emblemCss } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact | Scrap-Buzz",
  description: "Tell Scrap-Buzz what you are starting. We plan the website, system and marketing with you.",
};

export default function Contact() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="band start contact-page" id="start" aria-labelledby="start-title">
          <div className="container start-grid">
            <div className="start-copy rv">
              <h1 id="start-title">Tell us what you are starting</h1>
              <p>Send a few lines about the business and what it needs. We will plan it with you.</p>
              <dl className="contacts">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <span className="fill" data-fill="email">
                      Email address to add
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <span className="fill" data-fill="whatsapp">
                      WhatsApp number to add
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>Where</dt>
                  <dd>Clients in Bangladesh and abroad. We work in English.</dd>
                </div>
              </dl>
            </div>
            <div className="rv">
              <StartForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <Reveal />
    </>
  );
}
