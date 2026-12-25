import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SkipLink from "@/components/SkipLink";
import { emblemCss } from "@/lib/brand";
import { EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms and conditions | Scrap-Buzz",
  description: "The terms for using the Scrap-Buzz website and for working with us.",
};

const UPDATED = "22 December 2026";

export default function Terms() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <section className="band page-head legal-head" aria-labelledby="page-title">
          <div className="container">
            <h1 id="page-title">Terms and conditions</h1>
            <p>The terms for using this website and for working with us.</p>
            <p className="legal-date">Last updated {UPDATED}</p>
          </div>
        </section>
        <section className="band legal-band">
          <div className="container">
            <article className="legal">
              <h2>About these terms</h2>
              <p>
                These terms cover your use of the Scrap-Buzz website. By using the site you accept them. In these terms &ldquo;we&rdquo;
                means Scrap-Buzz and &ldquo;you&rdquo; means anyone using the site or working with us.
              </p>

              <h2>Working with us</h2>
              <p>
                Every project starts with a written quote or agreement that sets out what we will make, the price, the timeline and the
                payment terms. If that agreement and these terms ever differ, the agreement applies.
              </p>
              <ul>
                <li>Prices on a quote apply to the work it describes. New work outside it is quoted separately.</li>
                <li>Who owns the finished work, and from when, is set out in your project agreement.</li>
                <li>You confirm that you have the right to use the text, images, logos and other material you give us.</li>
                <li>You remain the owner of your material and of the data about your own customers.</li>
              </ul>

              <h2>Samples on this site</h2>
              <p>
                The sample screens on this site, such as the bakery, the boutique and the sales board, show example businesses. They
                are not real clients, and the names, orders and numbers in them are made up to show how a system works. The photos in
                them come from Wikimedia Commons and are credited where they appear.
              </p>

              <h2>Our products</h2>
              <p>
                Our own products, such as Gifly, run on their own sites. Where a product has its own terms, those terms apply to it.
              </p>

              <h2>Using the site</h2>
              <ul>
                <li>Do not try to break, overload or get unauthorised access to the site.</li>
                <li>Do not copy the site&apos;s design, text or code to present as your own.</li>
              </ul>

              <h2>Links to other sites</h2>
              <p>Where we link to other sites, we are not responsible for what they contain or how they handle your information.</p>

              <h2>Liability</h2>
              <p>
                We work to keep the site accurate and available, but we provide it as it is. As far as the law allows, we are not liable
                for any loss that comes from using this site. Our responsibility for project work is set out in your project agreement.
              </p>

              <h2>Changes to these terms</h2>
              <p>We may update these terms. The date at the top shows when they last changed.</p>

              <h2>Questions</h2>
              <p>
                Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
              </p>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
