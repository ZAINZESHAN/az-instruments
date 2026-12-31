"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/products/product-card";
import { CONSENT_EVENT } from "@/lib/analytics/consent";
import { trackCatalogueSearchPerformed } from "@/lib/analytics/events";
import {
  getCatalogueListingProducts,
  getCategoryTitle,
  getPlierProducts,
  isPlierProduct,
  type ProductCategoryId,
} from "@/lib/products";

type CollectionFilter = ProductCategoryId | "pliers" | "all";

const catalogueProducts = getCatalogueListingProducts();
const plierProducts = getPlierProducts();

function categoryFromSearch(value: string | null): CollectionFilter {
  if (
    value === "dental" ||
    value === "orthopedic" ||
    value === "orthodontic" ||
    value === "pliers"
  ) {
    return value;
  }
  return "all";
}

function matchesQuery(product: (typeof catalogueProducts)[number], query: string) {
  const haystack = [
    product.name,
    product.slug,
    product.catalogueCode,
    product.overview,
    getCategoryTitle(product.categoryId),
    isPlierProduct(product) ? "Pliers" : "",
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

export function ProductCollection() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const category = categoryFromSearch(searchParams.get("category"));

  function setCategory(next: CollectionFilter) {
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

  const visibleProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const source = category === "pliers" ? plierProducts : catalogueProducts;

    return source.filter((product) => {
      if (category !== "all" && category !== "pliers" && product.categoryId !== category) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      return matchesQuery(product, normalized);
    });
  }, [category, query]);

  useEffect(() => {
    const searchTerm = query.trim();
    if (!searchTerm) {
      return;
    }

    const timer = window.setTimeout(() => {
      trackCatalogueSearchPerformed({
        searchTerm,
        resultsCount: visibleProducts.length,
        instrumentCategory: category === "all" ? undefined : category,
      });
    }, 700);

    function resend() {
      trackCatalogueSearchPerformed({
        searchTerm,
        resultsCount: visibleProducts.length,
        instrumentCategory: category === "all" ? undefined : category,
      });
    }

    window.addEventListener(CONSENT_EVENT, resend);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(CONSENT_EVENT, resend);
    };
  }, [category, query, visibleProducts.length]);

  return (
    <>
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
          {(
            [
              ["all", "All categories"],
              ["dental", "Dental"],
              ["orthopedic", "Orthopedic"],
              ["orthodontic", "Orthodontic"],
              ["pliers", "Pliers"],
            ] as const
          ).map(([id, label]) => (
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

      <p className="mt-4 text-sm text-muted">
        {visibleProducts.length} {visibleProducts.length === 1 ? "instrument" : "instruments"}
      </p>

      {visibleProducts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-line bg-ice px-6 py-10 text-center">
          <p className="text-lg font-semibold text-navy">No instruments match this search.</p>
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 xl:gap-7">
          {visibleProducts.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
