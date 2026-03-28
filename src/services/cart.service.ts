import { cartItems } from "@/data/mock/cart";
import { products } from "@/data/mock/products";
import type { ResolvedCartItem } from "@/types/catalog";

export async function getCartDetails() {
  return cartItems.map<ResolvedCartItem>((item) => {
    const product = products.find((entry) => entry.id === item.productId);
    const variant = product?.variants.find(
      (entry) => entry.id === item.variantId
    );

    return {
      ...item,
      product,
      variant
    };
  });
}
