import type { Metadata } from "next";

import { EmptyState } from "@/components/ui/empty-state";
import { ProductRail } from "@/features/home/components/product-rail";
import { getWishlistProducts } from "@/services/wishlist.service";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Danh sach san pham da luu."
};

export default async function WishlistPage() {
  const items = await getWishlistProducts();

  if (items.length === 0) {
    return (
      <section className="container-shell py-12">
        <EmptyState
          title="Wishlist chua co san pham"
          description="Khi nguoi dung luu san pham, trang nay se tro thanh shortcut mua lai rat quan trong."
          actionLabel="Kham pha san pham"
          actionHref="/products"
        />
      </section>
    );
  }

  return (
    <ProductRail
      eyebrow="Wishlist"
      title="San pham da luu duoc trinh bay nhu mot rail mua lai ro rang va de quet."
      description="Trang nay dong vai tro shortcut quay lai mua nhanh, khong chi la noi de luu tam."
      href="/products"
      actionLabel="Xem them san pham"
      products={items}
    />
  );
}
