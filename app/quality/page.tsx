import type { Metadata } from "next";
import { QualityPageContent } from "@/components/quality/quality-page";
import { pageSeo } from "@/lib/seo";

const description =
  "AZ Instruments holds ISO 13485:2003, ISO 9001:2008, and a CE certificate.";

export const metadata: Metadata = {
  title: "Quality & Certificates",
  description,
  ...pageSeo({ title: "Quality & Certificates | AZ Instruments", description, path: "/quality" }),
};

export default function QualityPage() {
  return <QualityPageContent />;
}
