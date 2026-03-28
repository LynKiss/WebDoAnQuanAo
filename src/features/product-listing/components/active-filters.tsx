import Link from "next/link";

import type { CatalogSearchParams } from "@/types/catalog-query";
import { toSearchString } from "@/utils/query-string";

type ActiveFiltersProps = {
  searchParams: CatalogSearchParams;
};

const filterLabels: Record<string, string> = {
  category: "Danh muc",
  collection: "Bo suu tap",
  size: "Size",
  color: "Mau",
  price: "Gia",
  q: "Tu khoa"
};

export function ActiveFilters({ searchParams }: ActiveFiltersProps) {
  const entries = Object.entries(searchParams).filter(
    ([key, value]) => Boolean(value) && key !== "sort" && key !== "page" && key !== "tag"
  );

  if (entries.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {entries.map(([key, value]) => (
        <Link
          key={`${key}-${value}`}
          href={`/products${toSearchString(searchParams, {
            [key]: undefined,
            page: undefined
          })}`}
          className="rounded-full bg-muted px-4 py-2 text-sm font-medium text-foreground"
        >
          {filterLabels[key] ?? key}: {value} x
        </Link>
      ))}
    </div>
  );
}
