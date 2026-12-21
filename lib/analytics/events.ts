"use client";

import { trackEvent } from "@/lib/analytics/mixpanel";
import { getUtmSource } from "@/lib/analytics/utm";
import { getProduct, type ProductCategoryId } from "@/lib/products";

export type InquiryChannel = "contact_form" | "email" | "whatsapp";
export type InquiryType = "catalog_request" | "custom_oem" | "private_label" | "sample_request";

function withUtm(properties: Record<string, string | number | boolean | string[]>) {
  const utmSource = getUtmSource();
  return utmSource ? { ...properties, utm_source: utmSource } : properties;
}

let lastCatalogKey = "";
let lastCatalogAt = 0;

export function trackCatalogPageViewed(input: {
  patternId: string;
  patternName: string;
  instrumentCategory: ProductCategoryId;
}) {
  const now = Date.now();
  if (input.patternId === lastCatalogKey && now - lastCatalogAt < 1500) {
    return;
  }
  lastCatalogKey = input.patternId;
  lastCatalogAt = now;

  trackEvent(
    "catalog_page_viewed",
    withUtm({
      pattern_id: input.patternId,
      pattern_name: input.patternName,
      instrument_category: input.instrumentCategory,
    }),
  );
}

export function trackCatalogueSearchPerformed(input: {
  searchTerm: string;
  resultsCount: number;
  instrumentCategory?: string;
}) {
  const properties: Record<string, string | number | boolean | string[]> = {
    search_term: input.searchTerm,
    results_count: input.resultsCount,
  };

  if (input.instrumentCategory) {
    properties.instrument_category = input.instrumentCategory;
  }

  trackEvent("catalogue_search_performed", withUtm(properties));
}

export function trackInquirySubmitted(input: {
  inquiryChannel: InquiryChannel;
  inquiryType?: InquiryType;
  preferredDestinationCountry?: string;
  instrumentCategories?: string[];
}) {
  const properties: Record<string, string | number | boolean | string[]> = {
    inquiry_channel: input.inquiryChannel,
  };

  if (input.inquiryType) {
    properties.inquiry_type = input.inquiryType;
  }
  if (input.preferredDestinationCountry?.trim()) {
    properties.preferred_destination_country = input.preferredDestinationCountry.trim();
  }
  if (input.instrumentCategories?.length) {
    properties.instrument_categories = input.instrumentCategories.map(normalizeCategory);
  }

  trackEvent("inquiry_submitted", properties);
}

function normalizeCategory(value: string) {
  const normalized = value.trim().toLowerCase();
  if (normalized === "multiple categories") return "multiple";
  return normalized;
}

export function inquiryTypeFromEnquiryType(enquiryType: string): InquiryType | undefined {
  if (enquiryType === "OEM / Private Label") return "private_label";
  if (enquiryType === "Custom Requirements") return "custom_oem";
  if (enquiryType === "Product Enquiry" || enquiryType === "Bulk Order") return "catalog_request";
  return undefined;
}

export function inquiryContextFromPath(pathname: string): {
  inquiryType?: InquiryType;
  instrumentCategories?: string[];
} {
  if (pathname.startsWith("/oem")) {
    return { inquiryType: "private_label" };
  }

  const match = pathname.match(/^\/products\/([^/]+)/);
  if (!match) {
    return {};
  }

  const product = getProduct(match[1]);
  if (!product) {
    return { inquiryType: "catalog_request" };
  }

  return {
    inquiryType: "catalog_request",
    instrumentCategories: [product.categoryId],
  };
}
