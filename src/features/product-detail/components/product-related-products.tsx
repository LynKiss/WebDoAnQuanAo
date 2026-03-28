import { ProductCard } from "@/components/shared/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Product } from "@/types/catalog";

type ProductRelatedProductsProps = {
  products: Product[];
};

export function ProductRelatedProducts({
  products
}: ProductRelatedProductsProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="container-shell space-y-8 py-8 lg:py-10">
      <SectionHeading
        eyebrow="Lien quan"
        title="SKU lien quan duoc dat ngay duoi PDP de giu luong mua hang lien tuc."
        description="Chon san pham theo category va collection giup nguoi dung kham pha tiep ma khong can quay lai listing."
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
