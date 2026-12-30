import type { Metadata } from "next";
import { AboutPreview } from "@/components/home/about-preview";
import { CategoryPreview } from "@/components/home/category-preview";
import { EnquiryCta } from "@/components/home/enquiry-cta";
import { FeaturedInstruments } from "@/components/home/featured-instruments";
import { Hero } from "@/components/home/hero";
import { ManufacturingPreview } from "@/components/home/manufacturing-preview";
import { OemPreview } from "@/components/home/oem-preview";
import { PartnershipPreview } from "@/components/home/partnership-preview";
import { PliersCollection } from "@/components/home/pliers-collection";
import { QualityPreview } from "@/components/home/quality-preview";
import { Trust } from "@/components/home/trust";
import { WhyAz } from "@/components/home/why-az";
import { OrganizationJsonLd } from "@/components/seo/organization-json-ld";
import { pageSeo } from "@/lib/seo";

const homeTitle = "Surgical Instrument Manufacturer in Pakistan | AZ Instruments";
const homeDescription =
  "AZ Instruments is a Sialkot-based manufacturer of dental, orthodontic, and orthopedic instruments. Explore our products and enquire about OEM and custom manufacturing.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  keywords: [
    "Surgical Instrument Manufacturer in Pakistan",
    "Surgical Instruments Manufacturer Sialkot",
    "Dental Instruments Manufacturer",
    "Orthodontic Instruments Manufacturer",
    "Orthopedic Instruments Manufacturer",
    "Orthodontic Pliers and Cutters",
    "OEM Surgical Instruments",
    "Custom Surgical Instrument Manufacturing",
  ],
  ...pageSeo({
    title: homeTitle,
    description: homeDescription,
    path: "/",
  }),
};

export default function Home() {
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <Trust />
      <PliersCollection />
      <CategoryPreview />
      <FeaturedInstruments />
      <AboutPreview />
      <WhyAz />
      <ManufacturingPreview />
      <QualityPreview />
      <OemPreview />
      <PartnershipPreview />
      <EnquiryCta />
    </>
  );
}
