import { Suspense } from "react";
import { ProductCard } from "@/components/products/product-card";
import { ProductCatalogueFilters } from "@/components/products/product-catalogue-filters";
import type { CatalogueListingItem } from "@/lib/catalogue-filter";
import {
  getCatalogueListingProducts,
  getCategoryTitle,
  isPlierProduct,
} from "@/lib/products";

const FILTERS = [
  ["all", "All categories"],
  ["dental", "Dental"],
  ["orthopedic", "Orthopedic"],
  ["orthodontic", "Orthodontic"],
  ["pliers", "Pliers"],
] as const;

const catalogueProducts = getCatalogueListingProducts();

const listingItems: CatalogueListingItem[] = catalogueProducts.map((product) => ({
  slug: product.slug,
  categoryId: product.categoryId,
  isPlier: isPlierProduct(product),
  searchText: [
    product.name,
    product.slug,
    product.catalogueCode,
    product.overview,
    getCategoryTitle(product.categoryId),
    isPlierProduct(product) ? "Pliers" : "",
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase(),
}));

function ProductCatalogueFiltersFallback() {
  return (
    <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <label className="sr-only" htmlFor="product-search">
        Search instruments
      </label>
      <input
        id="product-search"
        defaultValue=""
        placeholder="Search by instrument name"
        readOnly
        className="h-11 w-full rounded-lg border border-line bg-white px-3 text-base text-navy outline-none placeholder:text-muted focus:border-blue sm:text-sm lg:max-w-sm"
      />
      <div className="flex flex-wrap gap-2" role="group" aria-label="Category">
        {FILTERS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === "all"}
            disabled
            className={
              id === "all"
                ? "inline-flex min-h-11 items-center rounded-full bg-navy px-4 text-sm font-semibold text-white"
                : "inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy"
            }
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProductCollection() {
  return (
    <>
      <Suspense fallback={<ProductCatalogueFiltersFallback />}>
        <ProductCatalogueFilters items={listingItems} />
      </Suspense>

      <p id="product-catalogue-count" className="mt-4 text-sm text-muted">
        {catalogueProducts.length}{" "}
        {catalogueProducts.length === 1 ? "instrument" : "instruments"}
      </p>

      <div
        id="product-catalogue-empty"
        hidden
        className="mt-8 rounded-2xl border border-line bg-ice px-6 py-10 text-center"
      >
        <p className="text-lg font-semibold text-navy">No instruments match this search.</p>
      </div>

      <ul
        id="product-catalogue-grid"
        className="mt-10 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 xl:gap-7"
      >
        {catalogueProducts.map((product) => (
          <li key={product.slug} data-slug={product.slug}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </>
  );
}
