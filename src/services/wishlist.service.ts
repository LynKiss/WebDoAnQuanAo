import { products } from "@/data/mock/products";
import { wishlistProductIds } from "@/data/mock/wishlist";

export async function getWishlistProducts() {
  return products.filter((product) => wishlistProductIds.includes(product.id));
}
