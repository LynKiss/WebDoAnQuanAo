import type { CartItem, Product } from "@/types/catalog";

export function getCartSummary(
  items: Array<CartItem & { product?: Product | null }>,
  shippingFee = 18
) {
  const subtotal = items.reduce((total, item) => {
    const linePrice = (item.product?.price ?? 0) * item.quantity;
    return total + linePrice;
  }, 0);

  return {
    subtotal,
    shippingFee,
    total: subtotal + shippingFee
  };
}
