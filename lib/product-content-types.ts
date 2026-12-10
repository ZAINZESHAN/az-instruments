/**
 * Detailed product-page content for international B2B buyers.
 *
 * Industry pattern information only. Do not store invented AZ sizes, steel
 * grades, finishes, certifications, MOQ or performance claims here.
 * AZ-specific verified values remain in lib/products.ts (e.g. specs).
 */

export type ProductFaq = {
  question: string;
  answer: string;
};

export type ProductDetailContent = {
  /** Short introduction shown under the product name. */
  introduction: string;
  overview: string;
  purpose: string;
  applications: string[];
  generalUse: string;
  features: string[];
  alsoKnownAs: string[];
  faqs: ProductFaq[];
};

export type ProductContentEntry =
  | ({ published: true } & ProductDetailContent)
  | {
      published: false;
      /** Internal note; not shown as detailed product copy. */
      pendingReason: string;
    };

export type ProductContentMap = Record<string, ProductContentEntry>;
