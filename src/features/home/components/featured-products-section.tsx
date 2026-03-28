import { ProductCard } from "@/components/shared/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Product } from "@/types/catalog";

type FeaturedProductsSectionProps = {
  products: Product[];
};

export function FeaturedProductsSection({
  products
}: FeaturedProductsSectionProps) {
  return (
    <section className="container-shell space-y-8 py-12 lg:py-16">
      <SectionHeading
        eyebrow="Featured"
        title="Elevated essentials with strong commercial appeal."
        description="A reusable card grid suitable for homepage rails, search results, category pages, and wishlist experiences."
      />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
