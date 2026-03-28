import Link from "next/link";

import { SORT_OPTIONS } from "@/constants/catalog";
import type { CatalogSearchParams } from "@/types/catalog-query";
import { toSearchString } from "@/utils/query-string";

type ProductToolbarProps = {
  total: number;
  searchParams: CatalogSearchParams;
};

export function ProductToolbar({
  total,
  searchParams
}: ProductToolbarProps) {
  const currentSort = searchParams.sort ?? "featured";

  return (
    <div className="surface-card flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">Tim thay {total} san pham</p>
        <p className="text-sm text-muted-foreground">
          Uu tien category entry, collection va bo loc ro rang de scan nhanh.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {SORT_OPTIONS.map((option) => {
          const isActive = currentSort === option.value;

          return (
            <Link
              key={option.value}
              href={`/products${toSearchString(searchParams, {
                sort: option.value,
                page: undefined
              })}`}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-surface hover:bg-muted"
              }`}
            >
              {option.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
