const UTM_STORAGE_KEY = "az_utm_source";

function referrerGroup(referrer: string) {
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    if (!host || host === window.location.hostname.replace(/^www\./, "")) {
      return undefined;
    }
    if (host.includes("google.")) return "google";
    if (host.includes("bing.")) return "bing";
    if (host.includes("yahoo.")) return "yahoo";
    if (host.includes("linkedin.")) return "linkedin";
    if (host.includes("facebook.") || host.includes("fb.")) return "facebook";
    if (host.includes("instagram.")) return "instagram";
    return host;
  } catch {
    return undefined;
  }
}

export function getUtmSource() {
  if (typeof window === "undefined") {
    return undefined;
  }

  const fromUrl = new URLSearchParams(window.location.search).get("utm_source")?.trim();
  if (fromUrl) {
    window.sessionStorage.setItem(UTM_STORAGE_KEY, fromUrl);
    return fromUrl;
  }

  const stored = window.sessionStorage.getItem(UTM_STORAGE_KEY)?.trim();
  if (stored) {
    return stored;
  }

  if (!document.referrer) {
    return "direct";
  }

  return referrerGroup(document.referrer);
}
