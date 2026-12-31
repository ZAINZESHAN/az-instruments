"use client";

import { canTrackAnalytics } from "@/lib/analytics/consent";

const INIT_FLAG = "__azMixpanelInitialized";

type MixpanelWindow = Window & {
  [INIT_FLAG]?: boolean;
};

type EventProperties = Record<string, string | number | boolean | string[]>;

type MixpanelClient = typeof import("mixpanel-browser").default;

type QueuedEvent = {
  name: string;
  properties?: EventProperties;
};

let mixpanelClient: MixpanelClient | undefined;
let loadPromise: Promise<MixpanelClient | undefined> | undefined;
const pendingEvents: QueuedEvent[] = [];

function token() {
  return process.env.NEXT_PUBLIC_MIXPANEL_TOKEN?.trim() ?? "";
}

function apiHost() {
  return process.env.NEXT_PUBLIC_MIXPANEL_API_HOST?.trim() || "https://api-eu.mixpanel.com";
}

function cleanProperties(properties?: EventProperties) {
  if (!properties) {
    return undefined;
  }

  return Object.fromEntries(
    Object.entries(properties).filter(([, value]) => {
      if (value === undefined || value === null) return false;
      if (typeof value === "string" && value.trim() === "") return false;
      if (Array.isArray(value) && value.length === 0) return false;
      return true;
    }),
  );
}

function flushPendingEvents(client: MixpanelClient) {
  const queued = pendingEvents.splice(0, pendingEvents.length);
  for (const event of queued) {
    client.track(event.name, event.properties);
  }
}

async function loadMixpanel() {
  if (typeof window === "undefined" || !canTrackAnalytics()) {
    return undefined;
  }

  const projectToken = token();
  if (!projectToken) {
    return undefined;
  }

  if (mixpanelClient) {
    const mixpanelWindow = window as MixpanelWindow;
    if (mixpanelClient.has_opted_out_tracking()) {
      mixpanelClient.opt_in_tracking();
    }
    mixpanelWindow[INIT_FLAG] = true;
    flushPendingEvents(mixpanelClient);
    return mixpanelClient;
  }

  const mixpanelModule = await import("mixpanel-browser");
  const mixpanel = mixpanelModule.default;

  if (!canTrackAnalytics()) {
    pendingEvents.length = 0;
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

  mixpanelClient = mixpanel;
  flushPendingEvents(mixpanel);
  return mixpanel;
}

export function ensureMixpanelInitialized() {
  if (typeof window === "undefined" || !canTrackAnalytics()) {
    return Promise.resolve(undefined);
  }

  if (!loadPromise) {
    loadPromise = loadMixpanel().finally(() => {
      if (!mixpanelClient) {
        loadPromise = undefined;
      }
    });
  }

  return loadPromise;
}

export async function optOutMixpanel() {
  pendingEvents.length = 0;

  if (typeof window === "undefined") {
    return;
  }

  const mixpanelWindow = window as MixpanelWindow;
  if (!mixpanelWindow[INIT_FLAG] && !mixpanelClient && !loadPromise) {
    return;
  }

  const client = mixpanelClient ?? (loadPromise ? await loadPromise : undefined);
  if (!client || !mixpanelWindow[INIT_FLAG]) {
    return;
  }

  client.opt_out_tracking();
}

export function trackEvent(name: string, properties?: EventProperties) {
  if (typeof window === "undefined" || !canTrackAnalytics()) {
    return;
  }

  const cleaned = cleanProperties(properties);

  if (mixpanelClient && (window as MixpanelWindow)[INIT_FLAG]) {
    mixpanelClient.track(name, cleaned);
    return;
  }

  pendingEvents.push({ name, properties: cleaned });
  void ensureMixpanelInitialized();
}
