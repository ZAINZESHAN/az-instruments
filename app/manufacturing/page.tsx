import type { Metadata } from "next";
import { ManufacturingPageContent } from "@/components/manufacturing/manufacturing-page";
import { pageSeo } from "@/lib/seo";

const description =
  "AZ Instruments in Sialkot supplies dental, orthopedic, and orthodontic instruments, with attention to pattern detail and buyer requirements.";

export const metadata: Metadata = {
  title: "Manufacturing",
  description,
  ...pageSeo({ title: "Manufacturing | AZ Instruments", description, path: "/manufacturing" }),
};

export default function ManufacturingPage() {
  return <ManufacturingPageContent />;
}
