"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  CONSENT_EVENT,
  readConsent,
  writeConsent,
  type ConsentValue,
} from "@/lib/analytics/consent";
import { ensureMixpanelInitialized, optOutMixpanel } from "@/lib/analytics/mixpanel";

function subscribe(onStoreChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getClientConsent() {
  return readConsent();
}

function getServerConsent(): ConsentValue | null {
  return null;
}

function subscribeMounted() {
  return () => {};
}

export function CookieConsent() {
  const mounted = useSyncExternalStore(subscribeMounted, () => true, () => false);
  const choice = useSyncExternalStore(subscribe, getClientConsent, getServerConsent);
  const [forceOpen, setForceOpen] = useState(false);

  useEffect(() => {
    function reopen() {
      setForceOpen(true);
    }

    window.addEventListener("az-open-cookie-settings", reopen);
    return () => window.removeEventListener("az-open-cookie-settings", reopen);
  }, []);

  if (!mounted) {
    return null;
  }

  const open = forceOpen || choice === null;
  if (!open) {
    return null;
  }

  function save(next: ConsentValue) {
    writeConsent(next);
    setForceOpen(false);
    if (next === "granted") {
      void ensureMixpanelInitialized();
    } else {
      void optOutMixpanel();
    }
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-[90] p-4 sm:p-6">
      <div
        role="dialog"
        aria-labelledby="cookie-consent-title"
        aria-describedby="cookie-consent-text"
        className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-line bg-white p-5 shadow-[0_18px_50px_-24px_rgba(23,43,77,0.55)] sm:flex-row sm:items-end sm:justify-between"
      >
        <div className="max-w-xl text-left">
          <p id="cookie-consent-title" className="text-sm font-bold text-navy">
            Cookies for website analytics
          </p>
          <p id="cookie-consent-text" className="mt-2 text-sm leading-6 text-navy/75">
            Cookies are small files saved in your browser. AZ Instruments uses them to see
            which instruments buyers view and how enquiries start. This does not collect
            payment details. You can accept or decline.
          </p>
          {choice ? (
            <p className="mt-2 text-xs text-muted">
              Current choice: {choice === "granted" ? "accepted" : "declined"}.
            </p>
          ) : null}
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => save("denied")}
            className="inline-flex h-11 items-center justify-center rounded-lg border border-line bg-white px-4 text-sm font-semibold text-navy hover:border-blue hover:text-blue"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => save("granted")}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-blue px-4 text-sm font-semibold text-white hover:bg-blue-deep"
          >
            Accept cookies
          </button>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 items-center ${className ?? ""}`.trim()}
      onClick={() => window.dispatchEvent(new Event("az-open-cookie-settings"))}
    >
      Cookie settings
    </button>
  );
}
