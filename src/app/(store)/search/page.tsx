import type { Metadata } from "next";

import { SearchPageView } from "@/features/search/components/search-page-view";
import { getSearchSuggestions, searchProducts } from "@/services/product.service";
import { normalizeCatalogSearchParams } from "@/utils/search-params";

export const metadata: Metadata = {
  title: "Tim kiem",
  description: "Trang tim kiem san pham cho storefront thoi trang."
};

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SearchPage({
  searchParams
}: SearchPageProps) {
  const normalizedSearchParams = normalizeCatalogSearchParams(await searchParams);
  const [products, suggestions] = await Promise.all([
    searchProducts(normalizedSearchParams.q),
    getSearchSuggestions()
  ]);

  return (
    <SearchPageView
      keyword={normalizedSearchParams.q}
      products={products}
      suggestions={suggestions}
    />
  );
}
