import type { MetadataRoute } from "next";

import { products } from "@/data/mock/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const productEntries = products.map((product) => ({
    url: `https://example.com/products/${product.slug}`,
    lastModified: new Date()
  }));

  return [
    {
      url: "https://example.com",
      lastModified: new Date()
    },
    {
      url: "https://example.com/products",
      lastModified: new Date()
    },
    {
      url: "https://example.com/search",
      lastModified: new Date()
    },
    ...productEntries
  ];
}
