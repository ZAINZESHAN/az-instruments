import type { Metadata } from "next";
import { ProductsExperience } from "@/components/products/products-experience";
import { pageSeo } from "@/lib/seo";

const description =
  "Surgical, dental, and orthodontic instruments from AZ Instruments in Sialkot. Review patterns and request a quotation.";

export const metadata: Metadata = {
  title: "Products",
  description,
  ...pageSeo({ title: "Products | AZ Instruments", description, path: "/products" }),
};

export default function ProductsPage() {
  return <ProductsExperience />;
}
