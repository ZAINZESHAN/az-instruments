"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CONSENT_EVENT } from "@/lib/analytics/consent";
import { trackCatalogueSearchPerformed } from "@/lib/analytics/events";
import {
  categoryFromSearch,
  listingItemMatches,
  type CatalogueFilterId,
  type CatalogueListingItem,
} from "@/lib/catalogue-filter";

const FILTERS = [
  ["all", "All categories"],
  ["dental", "Dental"],
  ["orthopedic", "Orthopedic"],
  ["orthodontic", "Orthodontic"],
  ["pliers", "Pliers"],
] as const;

type ProductCatalogueFiltersProps = {
  items: CatalogueListingItem[];
};

function applyCatalogueFilter(visibleSlugs: Set<string>, total: number) {
  const grid = document.getElementById("product-catalogue-grid");
  const empty = document.getElementById("product-catalogue-empty");
  const count = document.getElementById("product-catalogue-count");

  if (grid) {
    for (const item of grid.querySelectorAll<HTMLElement>(":scope > li")) {
      const slug = item.dataset.slug;
      item.hidden = !slug || !visibleSlugs.has(slug);
    }
    grid.hidden = total === 0;
  }

  if (empty) {
    empty.hidden = total !== 0;
  }

  if (count) {
    count.textContent = `${total} ${total === 1 ? "instrument" : "instruments"}`;
  }
}

export function ProductCatalogueFilters({ items }: ProductCatalogueFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const category = categoryFromSearch(searchParams.get("category"));

  function setCategory(next: CatalogueFilterId) {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") {
      params.delete("category");
    } else {
      params.set("category", next);
    }
    const queryString = params.toString();
    const hash = window.location.hash;
    router.replace(
      `${pathname}${queryString ? `?${queryString}` : ""}${hash}`,
      { scroll: false },
    );
  }

  const visibleItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((item) => listingItemMatches(item, category, normalized));
  }, [category, items, query]);

  useEffect(() => {
    applyCatalogueFilter(
      new Set(visibleItems.map((item) => item.slug)),
      visibleItems.length,
    );
  }, [visibleItems]);

  useEffect(() => {
    const searchTerm = query.trim();
    if (!searchTerm) {
      return;
    }

    const timer = window.setTimeout(() => {
      trackCatalogueSearchPerformed({
        searchTerm,
        resultsCount: visibleItems.length,
        instrumentCategory: category === "all" ? undefined : category,
      });
    }, 700);

    function resend() {
      trackCatalogueSearchPerformed({
        searchTerm,
        resultsCount: visibleItems.length,
        instrumentCategory: category === "all" ? undefined : category,
      });
    }

    window.addEventListener(CONSENT_EVENT, resend);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(CONSENT_EVENT, resend);
    };
  }, [category, query, visibleItems.length]);

  return (
    <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <label className="sr-only" htmlFor="product-search">
        Search instruments
      </label>
      <input
        id="product-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by instrument name"
        className="h-11 w-full rounded-lg border border-line bg-white px-3 text-base text-navy outline-none placeholder:text-muted focus:border-blue sm:text-sm lg:max-w-sm"
      />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
        {FILTERS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={category === id}
            onClick={() => setCategory(id)}
            className={
              category === id
                ? "inline-flex min-h-11 items-center rounded-full bg-navy px-4 text-sm font-semibold text-white"
                : "inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy transition-colors hover:border-blue hover:text-blue"
            }
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
