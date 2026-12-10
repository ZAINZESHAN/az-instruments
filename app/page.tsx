import type { Metadata } from "next";
import { CategoryPreview } from "@/components/home/category-preview";
import { EnquiryCta } from "@/components/home/enquiry-cta";
import { FeaturedInstruments } from "@/components/home/featured-instruments";
import { Hero } from "@/components/home/hero";
import { QualityPreview } from "@/components/home/quality-preview";
import { Trust } from "@/components/home/trust";
import { WhyAz } from "@/components/home/why-az";
import { OrganizationJsonLd } from "@/components/seo/organization-json-ld";
import { pageSeo } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageSeo({
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <Trust />
      <FeaturedInstruments />
      <WhyAz />
      <CategoryPreview />
      <QualityPreview />
      <EnquiryCta />
    </>
  );
}
