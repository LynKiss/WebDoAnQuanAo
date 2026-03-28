import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Pagination } from "@/components/ui/pagination";
import { SectionHeading } from "@/components/ui/section-heading";
import type { CatalogSearchParams, ProductListingResult } from "@/types/catalog-query";
import { toSearchString } from "@/utils/query-string";
import { ActiveFilters } from "@/features/product-listing/components/active-filters";
import { FilterPanel } from "@/features/product-listing/components/filter-panel";
import { MobileFilterDrawer } from "@/features/product-listing/components/mobile-filter-drawer";
import { ProductGrid } from "@/features/product-listing/components/product-grid";
import { ProductToolbar } from "@/features/product-listing/components/product-toolbar";

type ProductListingViewProps = {
  listing: ProductListingResult;
  searchParams: CatalogSearchParams;
};

export function ProductListingView({
  listing,
  searchParams
}: ProductListingViewProps) {
  return (
    <section className="container-shell space-y-8 py-10 lg:py-12">
      <div className="space-y-5">
        <Breadcrumb
          items={[
            { label: "Trang chu", href: "/" },
            { label: "San pham" }
          ]}
        />
        <SectionHeading
          eyebrow="Catalog"
          title="Trang listing duoc to chuc de loc nhanh, scan nhanh va mo rong de dang."
          description="Desktop co sidebar bo loc, mobile van uu tien tap trung vao card va thanh sort/filter de giam nhieu thao tac."
        />
      </div>

      <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
        <aside className="xl:sticky xl:top-28 xl:self-start">
          <div className="hidden xl:block">
            <FilterPanel searchParams={searchParams} />
          </div>
        </aside>

        <div className="space-y-6">
          <MobileFilterDrawer searchParams={searchParams} />
          <ProductToolbar total={listing.total} searchParams={searchParams} />
          <ActiveFilters searchParams={searchParams} />
          <ProductGrid products={listing.products} />
          <Pagination
            currentPage={listing.currentPage}
            totalPages={listing.totalPages}
            createHref={(page) =>
              `/products${toSearchString(searchParams, { page: String(page) })}`
            }
          />
        </div>
      </div>
    </section>
  );
}
