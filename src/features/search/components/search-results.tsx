import { ProductGrid } from "@/features/product-listing/components/product-grid";
import type { Product } from "@/types/catalog";

type SearchResultsProps = {
  products: Product[];
  keyword?: string;
};

export function SearchResults({ products, keyword }: SearchResultsProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-foreground">
          {keyword ? `Ket qua cho "${keyword}"` : "Tat ca ket qua"}
        </h2>
        <p className="text-sm text-muted-foreground">
          {products.length} ket qua phu hop
        </p>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
