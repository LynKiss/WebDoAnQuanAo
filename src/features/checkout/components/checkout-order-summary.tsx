import type { ResolvedCartItem } from "@/types/catalog";
import { getCartSummary } from "@/hooks/useCartSummary";
import { formatCurrency } from "@/utils/format";

type CheckoutOrderSummaryProps = {
  items: ResolvedCartItem[];
};

export function CheckoutOrderSummary({
  items
}: CheckoutOrderSummaryProps) {
  const summary = getCartSummary(items);

  return (
    <aside className="surface-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Don hang</h2>
      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-foreground">
                {item.product?.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {item.variant?.color} / {item.variant?.size} x {item.quantity}
              </p>
            </div>
            <p className="text-sm font-semibold">
              {formatCurrency((item.product?.price ?? 0) * item.quantity)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Tam tinh</span>
          <span>{formatCurrency(summary.subtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Giao hang</span>
          <span>{formatCurrency(summary.shippingFee)}</span>
        </div>
        <div className="flex items-center justify-between text-base font-semibold">
          <span>Tong cong</span>
          <span>{formatCurrency(summary.total)}</span>
        </div>
      </div>
    </aside>
  );
}
