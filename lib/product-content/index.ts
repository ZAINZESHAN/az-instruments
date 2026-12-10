import { products } from "@/lib/products";
import type { ProductContentEntry } from "@/lib/product-content-types";
import { boneContent } from "@/lib/product-content/bone";
import { dentalContent } from "@/lib/product-content/dental";
import { orthodonticContent } from "@/lib/product-content/orthodontic";
import { pendingContent } from "@/lib/product-content/pending";
import { surgicalContent } from "@/lib/product-content/surgical";

const content = {
  ...surgicalContent,
  ...boneContent,
  ...dentalContent,
  ...orthodonticContent,
  ...pendingContent,
} as const satisfies Record<string, ProductContentEntry>;

for (const product of products) {
  if (!(product.slug in content)) {
    throw new Error(`Missing product content for slug: ${product.slug}`);
  }
}

for (const slug of Object.keys(content)) {
  if (!products.some((product) => product.slug === slug)) {
    throw new Error(`Product content has unknown slug: ${slug}`);
  }
}

export function getProductContent(slug: string): ProductContentEntry | undefined {
  return content[slug as keyof typeof content];
}

export function getPublishedProductContent(slug: string) {
  const entry = getProductContent(slug);
  return entry?.published ? entry : undefined;
}

export function countPublishedProductContent() {
  return Object.values(content).filter((entry) => entry.published).length;
}

export function countPendingProductContent() {
  return Object.values(content).filter((entry) => !entry.published).length;
}
