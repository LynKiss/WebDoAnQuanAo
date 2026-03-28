import { products } from "@/data/mock/products";
import type {
  CatalogSearchParams,
  ProductListingResult
} from "@/types/catalog-query";

const PAGE_SIZE = 6;

export async function getFeaturedProducts() {
  return products.slice(0, 4);
}

export async function getProducts() {
  return products;
}

export async function getBestSellerProducts() {
  return products.filter((product) => product.isBestSeller).slice(0, 4);
}

export async function getNewArrivalProducts() {
  return products.filter((product) => product.isNewArrival).slice(0, 4);
}

export async function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug) ?? null;
}

export async function getRelatedProducts(slug: string, limit = 4) {
  const currentProduct = products.find((product) => product.slug === slug);

  if (!currentProduct) {
    return [];
  }

  return products
    .filter(
      (product) =>
        product.slug !== slug &&
        (product.category === currentProduct.category ||
          product.collection === currentProduct.collection)
    )
    .slice(0, limit);
}

export async function getSearchSuggestions() {
  return [
    "ao polo",
    "ao thun",
    "quan short",
    "legging",
    "do the thao"
  ];
}

function matchesPriceRange(price: number, priceFilter?: string) {
  if (!priceFilter) {
    return true;
  }

  if (priceFilter === "under-300") {
    return price < 300000;
  }

  if (priceFilter === "300-500") {
    return price >= 300000 && price <= 500000;
  }

  if (priceFilter === "over-500") {
    return price > 500000;
  }

  return true;
}

function sortCatalogItems(items: typeof products, sort?: string) {
  const clonedItems = [...items];

  switch (sort) {
    case "price-asc":
      return clonedItems.sort((left, right) => left.price - right.price);
    case "price-desc":
      return clonedItems.sort((left, right) => right.price - left.price);
    case "newest":
      return clonedItems.sort(
        (left, right) => Number(Boolean(right.isNewArrival)) - Number(Boolean(left.isNewArrival))
      );
    case "best-selling":
      return clonedItems.sort(
        (left, right) => Number(Boolean(right.isBestSeller)) - Number(Boolean(left.isBestSeller))
      );
    default:
      return clonedItems;
  }
}

function filterCatalogItems(searchParams: CatalogSearchParams) {
  const keyword = searchParams.q?.trim().toLowerCase() ?? "";

  return products.filter((product) => {
    const matchesKeyword =
      !keyword ||
      [product.name, product.summary, product.description, product.collection]
        .join(" ")
        .toLowerCase()
        .includes(keyword);

    const matchesCategory =
      !searchParams.category || product.category === searchParams.category;

    const matchesCollection =
      !searchParams.collection || product.collection === searchParams.collection;

    const matchesSize =
      !searchParams.size || product.sizes.includes(searchParams.size);

    const matchesColor =
      !searchParams.color || product.colors.includes(searchParams.color);

    const matchesTag =
      !searchParams.tag ||
      (searchParams.tag === "sale" && Boolean(product.compareAtPrice)) ||
      (searchParams.tag === "workwear" &&
        product.collection === "daily-uniform") ||
      (searchParams.tag === "weekend" &&
        product.collection === "summer-ease") ||
      (searchParams.tag === "women-active" &&
        product.collection === "soft-motion") ||
      (searchParams.tag === "running" &&
        product.collection === "move-better") ||
      (searchParams.tag === "gym" && product.collection === "move-better") ||
      (searchParams.tag === "pickleball" &&
        product.collection === "move-better") ||
      (searchParams.tag === "gift" && product.price >= 300000);

    return (
      matchesKeyword &&
      matchesCategory &&
      matchesCollection &&
      matchesSize &&
      matchesColor &&
      matchesTag &&
      matchesPriceRange(product.price, searchParams.price)
    );
  });
}

export async function getProductListing(
  searchParams: CatalogSearchParams
): Promise<ProductListingResult> {
  const filteredProducts = sortCatalogItems(
    filterCatalogItems(searchParams),
    searchParams.sort
  );
  const currentPage = Number(searchParams.page ?? "1");
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;

  return {
    products: filteredProducts.slice(startIndex, startIndex + PAGE_SIZE),
    total: filteredProducts.length,
    currentPage: safePage,
    totalPages,
    pageSize: PAGE_SIZE
  };
}

export async function searchProducts(query?: string) {
  return filterCatalogItems({ q: query }).slice(0, 8);
}
