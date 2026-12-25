import type { Metadata } from "next";
import { ContactPageContent } from "@/components/contact/contact-page";
import { pageSeo } from "@/lib/seo";

const description =
  "Contact AZ Instruments in Sialkot for product information, quotations, and business enquiries. WhatsApp +92 3406650145.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  ...pageSeo({ title: "Contact | AZ Instruments", description, path: "/contact" }),
};

export default function ContactPage() {
  return <ContactPageContent />;
}
