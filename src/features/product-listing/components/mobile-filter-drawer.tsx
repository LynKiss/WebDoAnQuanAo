"use client";

import { useDisclosure } from "@/hooks/useDisclosure";
import type { CatalogSearchParams } from "@/types/catalog-query";
import { FilterPanel } from "@/features/product-listing/components/filter-panel";

type MobileFilterDrawerProps = {
  searchParams: CatalogSearchParams;
};

export function MobileFilterDrawer({
  searchParams
}: MobileFilterDrawerProps) {
  const disclosure = useDisclosure();

  return (
    <>
      <button
        type="button"
        onClick={disclosure.open}
        className="focus-ring inline-flex rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold xl:hidden"
      >
        Mo bo loc
      </button>

      {disclosure.isOpen ? (
        <div className="fixed inset-0 z-50 xl:hidden">
          <button
            type="button"
            onClick={disclosure.close}
            className="absolute inset-0 bg-slate-950/45"
            aria-label="Dong bo loc"
          />
          <div className="absolute right-0 top-0 h-full w-full max-w-sm overflow-y-auto bg-background p-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-lg font-semibold">Bo loc san pham</p>
              <button
                type="button"
                onClick={disclosure.close}
                className="focus-ring rounded-full px-3 py-2 text-sm font-semibold"
              >
                Dong
              </button>
            </div>
            <FilterPanel searchParams={searchParams} />
          </div>
        </div>
      ) : null}
    </>
  );
}
