import type { Metadata } from "next";

import { ProductListingView } from "@/features/product-listing/components/product-listing-view";
import { getProductListing } from "@/services/product.service";
import { normalizeCatalogSearchParams } from "@/utils/search-params";

export const metadata: Metadata = {
  title: "San pham",
  description:
    "Trang danh sach san pham voi bo loc, sort va card thuong mai ro rang."
};

type ProductsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function ProductsPage({
  searchParams
}: ProductsPageProps) {
  const normalizedSearchParams = normalizeCatalogSearchParams(await searchParams);
  const listing = await getProductListing(normalizedSearchParams);

  return (
    <ProductListingView
      listing={listing}
      searchParams={normalizedSearchParams}
    />
  );
}
