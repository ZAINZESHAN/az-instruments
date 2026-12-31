export type CatalogueFilterId =
  | "all"
  | "dental"
  | "orthopedic"
  | "orthodontic"
  | "pliers";

export type CatalogueListingItem = {
  slug: string;
  categoryId: "dental" | "orthopedic" | "orthodontic";
  isPlier: boolean;
  searchText: string;
};

export function categoryFromSearch(value: string | null): CatalogueFilterId {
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

export function listingItemMatches(
  item: CatalogueListingItem,
  category: CatalogueFilterId,
  query: string,
) {
  if (category === "pliers" && !item.isPlier) {
    return false;
  }
  if (category !== "all" && category !== "pliers" && item.categoryId !== category) {
    return false;
  }
  if (!query) {
    return true;
  }
  return item.searchText.includes(query);
}
