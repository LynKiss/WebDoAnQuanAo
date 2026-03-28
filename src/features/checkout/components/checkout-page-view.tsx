import type { ResolvedCartItem } from "@/types/catalog";
import { CheckoutForm } from "@/features/checkout/components/checkout-form";
import { CheckoutOrderSummary } from "@/features/checkout/components/checkout-order-summary";

type CheckoutPageViewProps = {
  items: ResolvedCartItem[];
};

export function CheckoutPageView({ items }: CheckoutPageViewProps) {
  return (
    <section className="container-shell grid gap-8 py-12 lg:grid-cols-[1fr_0.8fr]">
      <CheckoutForm />
      <CheckoutOrderSummary items={items} />
    </section>
  );
}
