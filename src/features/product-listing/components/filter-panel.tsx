"use client";

import Link from "next/link";

import { FILTER_GROUPS } from "@/constants/catalog";
import type { CatalogSearchParams } from "@/types/catalog-query";
import { toSearchString } from "@/utils/query-string";

type FilterPanelProps = {
  searchParams: CatalogSearchParams;
};

const keysToResetPage = { page: undefined };

export function FilterPanel({ searchParams }: FilterPanelProps) {
  return (
    <div className="surface-card space-y-6 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Bo loc</h2>
        <Link
          href={`/products${toSearchString(searchParams, {
            category: undefined,
            collection: undefined,
            size: undefined,
            color: undefined,
            price: undefined,
            ...keysToResetPage
          })}`}
          className="text-xs font-semibold uppercase tracking-[0.18em] text-primary"
        >
          Xoa loc
        </Link>
      </div>

      {FILTER_GROUPS.map((group) => (
        <div key={group.id} className="space-y-3 border-t border-border pt-5 first:border-t-0 first:pt-0">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {group.title}
          </h3>
          <div className="space-y-1">
            {group.options.map((option) => {
              const currentValue =
                searchParams[group.id as keyof CatalogSearchParams];
              const isActive = currentValue === option.value;

              return (
                <Link
                  key={option.value}
                  href={`/products${toSearchString(searchParams, {
                    [group.id]: isActive ? undefined : option.value,
                    ...keysToResetPage
                  })}`}
                  className={`flex items-center justify-between rounded-2xl px-3 py-2 text-sm transition ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  <span>{option.label}</span>
                  {isActive ? <span>Da chon</span> : null}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
