import type { CatalogSearchParams } from "@/types/catalog-query";

type SearchParamValue = string | string[] | undefined;

function getFirstValue(value: SearchParamValue) {
  return Array.isArray(value) ? value[0] : value;
}

export function normalizeCatalogSearchParams(
  searchParams: Record<string, SearchParamValue>
): CatalogSearchParams {
  return {
    category: getFirstValue(searchParams.category),
    collection: getFirstValue(searchParams.collection),
    sort: getFirstValue(searchParams.sort),
    q: getFirstValue(searchParams.q),
    size: getFirstValue(searchParams.size),
    color: getFirstValue(searchParams.color),
    price: getFirstValue(searchParams.price),
    tag: getFirstValue(searchParams.tag),
    page: getFirstValue(searchParams.page)
  };
}
