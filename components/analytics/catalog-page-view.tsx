"use client";

import { useEffect } from "react";
import { CONSENT_EVENT } from "@/lib/analytics/consent";
import { trackCatalogPageViewed } from "@/lib/analytics/events";
import type { ProductCategoryId } from "@/lib/products";

type CatalogPageViewProps = {
  patternId: string;
  patternName: string;
  instrumentCategory: ProductCategoryId;
};

export function CatalogPageView({
  patternId,
  patternName,
  instrumentCategory,
}: CatalogPageViewProps) {
  useEffect(() => {
    function send() {
      trackCatalogPageViewed({ patternId, patternName, instrumentCategory });
    }

    send();
    window.addEventListener(CONSENT_EVENT, send);
    return () => window.removeEventListener(CONSENT_EVENT, send);
  }, [patternId, patternName, instrumentCategory]);

  return null;
}
