export const CONSENT_STORAGE_KEY = "az_analytics_consent";
export const CONSENT_EVENT = "az-consent-change";

export type ConsentValue = "granted" | "denied";

export function readConsent(): ConsentValue | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  return value === "granted" || value === "denied" ? value : null;
}

export function canTrackAnalytics() {
  return readConsent() === "granted";
}

export function writeConsent(value: ConsentValue) {
  window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
