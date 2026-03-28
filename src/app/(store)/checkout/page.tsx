import type { Metadata } from "next";

import { CheckoutPageView } from "@/features/checkout/components/checkout-page-view";
import { getCartDetails } from "@/services/cart.service";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Thong tin giao hang, thanh toan va tom tat don hang."
};

export default async function CheckoutPage() {
  const items = await getCartDetails();

  return <CheckoutPageView items={items} />;
}
