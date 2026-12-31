"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

function scrollToCurrentHash(): boolean {
  const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
  if (!id) {
    return true;
  }

  const target = document.getElementById(id);
  if (!target) {
    return false;
  }

  target.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

export function HashScroll() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    let cancelled = false;
    let attempts = 0;
    let timer = 0;

    const tryScroll = () => {
      if (cancelled) {
        return;
      }
      if (scrollToCurrentHash() || attempts >= 24) {
        return;
      }
      attempts += 1;
      timer = window.setTimeout(tryScroll, 50);
    };

    tryScroll();

    const onHashChange = () => {
      attempts = 0;
      tryScroll();
    };

    window.addEventListener("hashchange", onHashChange);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [pathname, searchParams]);

  return null;
}
