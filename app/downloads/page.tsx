import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/layout/placeholder-page";
import { pageSeo } from "@/lib/seo";

// Placeholder page: kept out of search results and the sitemap until real files are added.
export const metadata: Metadata = {
  title: "Downloads",
  robots: { index: false, follow: true },
  openGraph: pageSeo({
    title: "Downloads | AZ Instruments",
    description: "Catalogue downloads from AZ Instruments.",
    path: "/downloads",
  }).openGraph,
};

export default function DownloadsPage() {
  return (
    <PlaceholderPage
      title="Downloads"
      message="This page is being prepared. Catalogue files will be added here when they are placed in the project."
    />
  );
}
