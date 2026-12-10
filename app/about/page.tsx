import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/about-page";
import { site } from "@/lib/site";
import { pageSeo } from "@/lib/seo";

const description =
  `${site.description} A.Z. Instruments Company is a member of the Sialkot Chamber of Commerce & Industry.`;

export const metadata: Metadata = {
  title: "About Us",
  description,
  ...pageSeo({ title: "About Us | AZ Instruments", description, path: "/about" }),
};

export default function AboutPage() {
  return <AboutPageContent />;
}
