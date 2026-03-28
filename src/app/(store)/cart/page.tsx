import type { Metadata } from "next";

import { CartPageView } from "@/features/cart/components/cart-page-view";
import { getCartDetails } from "@/services/cart.service";

export const metadata: Metadata = {
  title: "Gio hang",
  description: "Tom tat san pham da them truoc khi sang checkout."
};

export default async function CartPage() {
  const items = await getCartDetails();

  return <CartPageView items={items} />;
}
