import { ProductCard } from "@/components/shared/product/product-card";
import { EmptyState } from "@/components/ui/empty-state";
import type { Product } from "@/types/catalog";

type ProductGridProps = {
  products: Product[];
};

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <EmptyState
        title="Khong tim thay san pham phu hop"
        description="Thu xoa bot bo loc, doi tu khoa tim kiem, hoac quay lai cac category chinh de tim SKU gan hon voi nhu cau."
        actionLabel="Xem tat ca san pham"
        actionHref="/products"
      />
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
