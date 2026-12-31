"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CookieConsent } from "@/components/analytics/cookie-consent";
import { CONSENT_EVENT, canTrackAnalytics } from "@/lib/analytics/consent";
import {
  inquiryContextFromPath,
  trackInquirySubmitted,
} from "@/lib/analytics/events";
import { ensureMixpanelInitialized } from "@/lib/analytics/mixpanel";

function channelFromHref(href: string) {
  const value = href.toLowerCase();
  if (value.startsWith("mailto:")) return "email" as const;
  if (value.includes("wa.me/") || value.includes("whatsapp.com")) return "whatsapp" as const;
  return null;
}

export function AnalyticsRoot() {
  const pathname = usePathname();

  useEffect(() => {
    if (canTrackAnalytics()) {
      void ensureMixpanelInitialized();
    }

    function onConsent() {
      if (canTrackAnalytics()) {
        void ensureMixpanelInitialized();
      }
    }

    window.addEventListener(CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(CONSENT_EVENT, onConsent);
  }, []);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest("a");
      if (!link?.href) {
        return;
      }

      const channel = channelFromHref(link.href);
      if (!channel) {
        return;
      }

      const context = inquiryContextFromPath(pathname);
      trackInquirySubmitted({
        inquiryChannel: channel,
        inquiryType: context.inquiryType,
        instrumentCategories: context.instrumentCategories,
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  return <CookieConsent />;
}
