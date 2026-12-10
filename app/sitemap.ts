import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { absoluteUrl } from "@/lib/seo";

// Indexable pages only. `/downloads` is a noindex placeholder and is excluded.
const staticPaths = [
  "/",
  "/products",
  "/about",
  "/quality",
  "/manufacturing",
  "/oem",
  "/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticPaths.map((path) => ({ url: absoluteUrl(path) })),
    ...products.map((product) => ({
      url: absoluteUrl(`/products/${product.slug}`),
    })),
  ];
}
