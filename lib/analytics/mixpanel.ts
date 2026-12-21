"use client";

import mixpanel from "mixpanel-browser";
import { canTrackAnalytics } from "@/lib/analytics/consent";

const INIT_FLAG = "__azMixpanelInitialized";

type MixpanelWindow = Window & {
  [INIT_FLAG]?: boolean;
};

function token() {
  return process.env.NEXT_PUBLIC_MIXPANEL_TOKEN?.trim() ?? "";
}

function apiHost() {
  return process.env.NEXT_PUBLIC_MIXPANEL_API_HOST?.trim() || "https://api-eu.mixpanel.com";
}

export function ensureMixpanelInitialized() {
  if (typeof window === "undefined" || !canTrackAnalytics()) {
    return undefined;
  }

  const projectToken = token();
  if (!projectToken) {
    return undefined;
  }

  const mixpanelWindow = window as MixpanelWindow;
  if (!mixpanelWindow[INIT_FLAG]) {
    mixpanel.init(projectToken, {
      api_host: apiHost(),
      persistence: "localStorage",
      opt_out_tracking_by_default: false,
      debug: process.env.NODE_ENV !== "production",
    });
    mixpanelWindow[INIT_FLAG] = true;
  }

  if (mixpanel.has_opted_out_tracking()) {
    mixpanel.opt_in_tracking();
  }

  return mixpanel;
}

export function optOutMixpanel() {
  if (typeof window === "undefined") {
    return;
  }

  const mixpanelWindow = window as MixpanelWindow;
  if (!mixpanelWindow[INIT_FLAG]) {
    return;
  }

  mixpanel.opt_out_tracking();
}

type EventProperties = Record<string, string | number | boolean | string[]>;

export function trackEvent(name: string, properties?: EventProperties) {
  const client = ensureMixpanelInitialized();
  if (!client) {
    return;
  }

  const cleaned = properties
    ? Object.fromEntries(
        Object.entries(properties).filter(([, value]) => {
          if (value === undefined || value === null) return false;
          if (typeof value === "string" && value.trim() === "") return false;
          if (Array.isArray(value) && value.length === 0) return false;
          return true;
        }),
      )
    : undefined;

  client.track(name, cleaned);
}
