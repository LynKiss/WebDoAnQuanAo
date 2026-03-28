import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { ResolvedCartItem } from "@/types/catalog";
import { getCartSummary } from "@/hooks/useCartSummary";
import { formatCurrency } from "@/utils/format";

type CartSummaryProps = {
  items: ResolvedCartItem[];
};

export function CartSummary({ items }: CartSummaryProps) {
  const summary = getCartSummary(items);

  return (
    <aside className="surface-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Tom tat don hang</h2>
      <div className="mt-6 space-y-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Tam tinh</span>
          <span>{formatCurrency(summary.subtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Phi giao hang du kien</span>
          <span>{formatCurrency(summary.shippingFee)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Ma giam gia</span>
          <span>Nhap o buoc checkout</span>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-4 text-base font-semibold">
          <span>Tong cong</span>
          <span>{formatCurrency(summary.total)}</span>
        </div>
      </div>
      <div className="mt-6 space-y-3">
        <Link href="/checkout" className="block">
          <Button fullWidth>Tiep tuc thanh toan</Button>
        </Link>
        <Link href="/products" className="block">
          <Button variant="secondary" fullWidth>
            Tiep tuc mua san pham
          </Button>
        </Link>
      </div>
    </aside>
  );
}
