import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetailView } from "@/features/product-detail/components/product-detail-view";
import { ProductRelatedProducts } from "@/features/product-detail/components/product-related-products";
import {
  getProductBySlug,
  getRelatedProducts
} from "@/services/product.service";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "San pham khong ton tai"
    };
  }

  return {
    title: product.name,
    description: product.summary
  };
}

export default async function ProductDetailPage({
  params
}: ProductDetailPageProps) {
  const { slug } = await params;
  const [product, relatedProducts] = await Promise.all([
    getProductBySlug(slug),
    getRelatedProducts(slug)
  ]);

  if (!product) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    offers: {
      "@type": "Offer",
      priceCurrency: "VND",
      price: product.price
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ProductDetailView product={product} />
      <ProductRelatedProducts products={relatedProducts} />
    </>
  );
}
