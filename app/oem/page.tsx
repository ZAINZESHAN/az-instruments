import type { Metadata } from "next";
import { OemPageContent } from "@/components/oem/oem-page";
import { pageSeo } from "@/lib/seo";

const description =
  "AZ Instruments welcomes OEM enquiries for dental, orthopedic, and orthodontic instruments made to a drawing, sample, or specification.";

export const metadata: Metadata = {
  title: "OEM & Private Label",
  description,
  ...pageSeo({ title: "OEM & Private Label | AZ Instruments", description, path: "/oem" }),
};

export default function OemPage() {
  return <OemPageContent />;
}
