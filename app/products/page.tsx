import type { Metadata } from "next";
import { ProductsSection } from "@/components/home/Shared";
import Reveal from "@/components/Reveal";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SkipLink from "@/components/SkipLink";
import { emblemCss } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Products | Scrap-Buzz",
  description: "Software Scrap-Buzz builds and runs itself. The first products will be announced here.",
};

export default function Products() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: emblemCss() }} />
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <ProductsSection page />
      </main>
      <SiteFooter />
      <Reveal />
    </>
  );
}
