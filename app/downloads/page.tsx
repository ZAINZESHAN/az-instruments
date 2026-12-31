import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/placeholder-page";
import { pageSeo } from "@/lib/seo";

// Placeholder page: kept out of search results and the sitemap until real files are added.
const description = "Catalogue downloads from AZ Instruments.";

export const metadata: Metadata = {
  title: "Downloads",
  description,
  robots: { index: false, follow: true },
  ...pageSeo({
    title: "Downloads | AZ Instruments",
    description,
    path: "/downloads",
  }),
};

export default function DownloadsPage() {
  return (
    <PlaceholderPage
      title="Downloads"
      message="This page is being prepared. Catalogue files will be added here when they are placed in the project."
    />
  );
}
